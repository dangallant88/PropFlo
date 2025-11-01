from fastapi import FastAPI, APIRouter, HTTPException, Request
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage
import json
import asyncio
from retell import Retell
import hashlib
import hmac

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# AI Configuration
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

# Retell Configuration
RETELL_API_KEY = os.environ.get('RETELL_API_KEY')
WEBHOOK_SECRET = os.environ.get('WEBHOOK_SECRET', 'retell_webhook_secret_2024')

# Initialize Retell client
retell_client = None
if RETELL_API_KEY:
    retell_client = Retell(api_key=RETELL_API_KEY)
    logging.info("Retell client initialized successfully")
else:
    logging.warning("Retell API key not found")

# Lead Models
class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    property_type: str  # "buying" or "selling"
    location: Optional[str] = None
    budget: Optional[str] = None
    timeline: Optional[str] = None
    motivation: Optional[str] = None
    pre_approved: Optional[bool] = None
    score: Optional[int] = None
    classification: Optional[str] = None  # "hot", "warm", "cold"
    conversation_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str = Field(default="new")  # "new", "qualifying", "qualified"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class LeadCreate(BaseModel):
    name: str
    email: str
    phone: str
    property_type: str
    location: Optional[str] = None

class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    lead_id: str
    conversation_id: str
    sender: str  # "user" or "ai"
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ChatRequest(BaseModel):
    lead_id: str
    message: str

class QualificationUpdate(BaseModel):
    budget: Optional[str] = None
    timeline: Optional[str] = None
    motivation: Optional[str] = None
    pre_approved: Optional[bool] = None
    location: Optional[str] = None

# Voice Call Models
class VoiceCall(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    lead_id: str
    retell_call_id: Optional[str] = None
    phone_number: str
    direction: str  # "inbound" or "outbound"
    status: str = Field(default="initiated")  # "initiated", "ringing", "connected", "ended"
    duration_ms: Optional[int] = None
    transcript: Optional[str] = None
    recording_url: Optional[str] = None
    call_analysis: Optional[Dict[str, Any]] = None
    disconnection_reason: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    ended_at: Optional[datetime] = None

class OutboundCallRequest(BaseModel):
    lead_id: str
    phone_number: str
    from_number: Optional[str] = None

class WebhookEvent(BaseModel):
    event: str
    call: Dict[str, Any]

# Helper Functions
def calculate_lead_score(lead_data: dict) -> tuple[int, str]:
    """Calculate lead score from 1-10 and classification"""
    score = 0
    
    # Budget scoring (30% weight)
    budget = lead_data.get('budget') or ''
    budget = budget.lower() if budget else ''
    if 'million' in budget or '1000000' in budget or '500k' in budget:
        score += 3
    elif 'approved' in budget or '300k' in budget or '400k' in budget:
        score += 2.5
    elif budget and 'no' not in budget and 'unknown' not in budget:
        score += 1.5
    
    # Timeline scoring (25% weight)
    timeline = lead_data.get('timeline') or ''
    timeline = timeline.lower() if timeline else ''
    if 'immediately' in timeline or 'asap' in timeline or '1 month' in timeline:
        score += 2.5
    elif '3 month' in timeline or '6 month' in timeline:
        score += 2
    elif timeline and 'no rush' not in timeline:
        score += 1
    
    # Pre-approval scoring (25% weight)
    if lead_data.get('pre_approved') == True:
        score += 2.5
    elif lead_data.get('pre_approved') == False:
        score += 0.5
    
    # Motivation scoring (20% weight)
    motivation = lead_data.get('motivation') or ''
    motivation = motivation.lower() if motivation else ''
    if 'relocating' in motivation or 'job' in motivation or 'family' in motivation:
        score += 2
    elif 'investment' in motivation or 'upgrade' in motivation:
        score += 1.5
    elif motivation:
        score += 1
    
    # Normalize to 1-10 scale
    final_score = min(10, max(1, round(score)))
    
    # Classification
    if final_score >= 8:
        classification = "hot"
    elif final_score >= 5:
        classification = "warm"
    else:
        classification = "cold"
    
    return final_score, classification

async def get_ai_system_prompt(property_type: str) -> str:
    """Get AI system prompt for real estate qualification"""
    base_prompt = f"""
You are Sarah, a professional real estate assistant specializing in lead qualification for {property_type} properties.

Your goal is to gather key information to qualify leads:
1. Budget/price range and pre-approval status
2. Timeline for {property_type}
3. Specific location preferences
4. Motivation for {property_type}

Be conversational, empathetic, and professional. Ask one question at a time and build rapport.
Keep responses concise (1-2 sentences max). Always sound human and helpful.

Once you have gathered the key information, politely indicate the conversation can conclude by saying "Thank you for sharing all this information with me."
"""
    return base_prompt

async def create_retell_voice_agent() -> str:
    """Create a Retell AI voice agent for real estate qualification"""
    if not retell_client:
        raise HTTPException(status_code=500, detail="Retell client not initialized")
    
    try:
        agent_response = retell_client.agent.create(
            agent_name="Sarah - Real Estate Lead Qualifier",
            voice_id="11labs-Adrian",
            voice_model="eleven_turbo_v2_5",
            language="en-US",
            response_engine={
                "type": "retell-llm",
                "llm_id": "retell-default",
                "begin_message": "Hi there! I'm Sarah from your real estate team. How can I help you with your property needs today?"
            },
            general_prompt="""You are Sarah, a professional and friendly real estate lead qualification assistant. Your goal is to qualify leads by gathering key information in a conversational manner.

QUALIFICATION GOALS:
1. Property Interest: Are they buying or selling?
2. Budget/Price Range: What's their budget or expected selling price?
3. Timeline: When do they want to buy/sell?
4. Location: Where are they looking/selling?
5. Motivation: What's driving their decision?
6. Pre-approval: For buyers, are they pre-approved for financing?

CONVERSATION STYLE:
- Be warm, professional, and empathetic
- Ask one question at a time
- Build rapport and trust
- Keep responses concise (1-2 sentences)
- Acknowledge their responses before asking next question
- Sound natural and conversational

LEAD SCORING:
- HIGH: Pre-approved buyers with clear timeline, motivated sellers ready to list
- MEDIUM: Interested parties with some qualification details
- LOW: Early browsers without specific plans

Always end by saying you'll connect them with an agent and get their contact information.""",
            webhook_url=f"{os.getenv('WEBHOOK_URL', 'https://yourdomain.ngrok.io')}/api/webhooks/retell",
            webhook_timeout_ms=10000,
            max_call_duration_ms=1800000,  # 30 minutes
        )
        
        logging.info(f"Created Retell agent: {agent_response.agent_id}")
        return agent_response.agent_id
        
    except Exception as e:
        logging.error(f"Failed to create Retell agent: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to create voice agent: {str(e)}")

def verify_webhook_signature(body: str, signature: str) -> bool:
    """Verify webhook signature from Retell"""
    try:
        expected_signature = hmac.new(
            WEBHOOK_SECRET.encode(),
            body.encode(),
            hashlib.sha256
        ).hexdigest()
        
        return hmac.compare_digest(f"sha256={expected_signature}", signature)
    except Exception as e:
        logging.error(f"Webhook signature verification failed: {e}")
        return False

async def extract_qualification_data(conversation_history: List[dict]) -> QualificationUpdate:
    """Extract qualification data from conversation using AI"""
    try:
        # Create a new chat instance for data extraction
        extraction_chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=f"extraction_{uuid.uuid4()}",
            system_message="""You are a data extraction AI. Extract real estate qualification information from conversations.
            
Return ONLY a JSON object with these fields (use null for unknown values):
            {
                "budget": "string describing budget/price range",
                "timeline": "string describing timeline",
                "motivation": "string describing motivation",
                "pre_approved": boolean or null,
                "location": "string describing location preferences"
            }
            
Do not include any explanations, just the JSON."""
        ).with_model("openai", "gpt-4o")
        
        # Format conversation for extraction
        conversation_text = "\n".join([
            f"{msg['sender']}: {msg['message']}" for msg in conversation_history
        ])
        
        extraction_message = UserMessage(text=f"Extract qualification data from this conversation:\n{conversation_text}")
        response = await extraction_chat.send_message(extraction_message)
        
        # Parse JSON response
        try:
            extracted_data = json.loads(response.strip())
            return QualificationUpdate(**extracted_data)
        except json.JSONDecodeError:
            return QualificationUpdate()
            
    except Exception as e:
        logging.error(f"Data extraction error: {e}")
        return QualificationUpdate()

# API Routes
@api_router.post("/leads", response_model=Lead)
async def create_lead(lead_data: LeadCreate):
    """Create a new lead"""
    try:
        lead = Lead(**lead_data.dict())
        lead_dict = lead.dict()
        
        # Convert datetime objects to ISO strings for MongoDB
        lead_dict['created_at'] = lead_dict['created_at'].isoformat()
        lead_dict['updated_at'] = lead_dict['updated_at'].isoformat()
        
        await db.leads.insert_one(lead_dict)
        return lead
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/leads", response_model=List[Lead])
async def get_leads():
    """Get all leads"""
    try:
        leads = await db.leads.find().sort("created_at", -1).to_list(1000)
        
        # Convert ISO strings back to datetime objects
        for lead in leads:
            if isinstance(lead.get('created_at'), str):
                lead['created_at'] = datetime.fromisoformat(lead['created_at'])
            if isinstance(lead.get('updated_at'), str):
                lead['updated_at'] = datetime.fromisoformat(lead['updated_at'])
        
        return [Lead(**lead) for lead in leads]
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/leads/{lead_id}", response_model=Lead)
async def get_lead(lead_id: str):
    """Get a specific lead"""
    try:
        lead = await db.leads.find_one({"id": lead_id})
        if not lead:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        # Convert ISO strings back to datetime objects
        if isinstance(lead.get('created_at'), str):
            lead['created_at'] = datetime.fromisoformat(lead['created_at'])
        if isinstance(lead.get('updated_at'), str):
            lead['updated_at'] = datetime.fromisoformat(lead['updated_at'])
            
        return Lead(**lead)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.post("/chat")
async def chat_with_lead(chat_request: ChatRequest):
    """Handle chat conversation with lead"""
    try:
        # Get lead
        lead = await db.leads.find_one({"id": chat_request.lead_id})
        if not lead:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        # Save user message
        user_message = ChatMessage(
            lead_id=chat_request.lead_id,
            conversation_id=lead['conversation_id'],
            sender="user",
            message=chat_request.message
        )
        
        user_msg_dict = user_message.dict()
        user_msg_dict['timestamp'] = user_msg_dict['timestamp'].isoformat()
        await db.messages.insert_one(user_msg_dict)
        
        # Get conversation history
        messages = await db.messages.find({
            "conversation_id": lead['conversation_id']
        }).sort("timestamp", 1).to_list(1000)
        
        # Create AI chat instance
        system_prompt = await get_ai_system_prompt(lead['property_type'])
        ai_chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=lead['conversation_id'],
            system_message=system_prompt
        ).with_model("openai", "gpt-4o")
        
        # Send user message to AI
        ai_message = UserMessage(text=chat_request.message)
        ai_response = await ai_chat.send_message(ai_message)
        
        # Save AI response
        ai_message_obj = ChatMessage(
            lead_id=chat_request.lead_id,
            conversation_id=lead['conversation_id'],
            sender="ai",
            message=ai_response
        )
        
        ai_msg_dict = ai_message_obj.dict()
        ai_msg_dict['timestamp'] = ai_msg_dict['timestamp'].isoformat()
        await db.messages.insert_one(ai_msg_dict)
        
        # Extract qualification data and update lead
        conversation_history = [{
            'sender': msg['sender'],
            'message': msg['message']
        } for msg in messages]
        conversation_history.append({'sender': 'user', 'message': chat_request.message})
        conversation_history.append({'sender': 'ai', 'message': ai_response})
        
        qualification_data = await extract_qualification_data(conversation_history)
        
        # Update lead with new qualification data
        update_data = qualification_data.dict(exclude_unset=True)
        if update_data:
            # Calculate new score
            current_lead_data = dict(lead)
            current_lead_data.update(update_data)
            score, classification = calculate_lead_score(current_lead_data)
            
            update_data.update({
                'score': score,
                'classification': classification,
                'status': 'qualifying',
                'updated_at': datetime.now(timezone.utc).isoformat()
            })
            
            await db.leads.update_one(
                {"id": chat_request.lead_id},
                {"$set": update_data}
            )
        
        return {
            "message": ai_response,
            "lead_updated": bool(update_data)
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Chat error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/chat/{lead_id}/messages", response_model=List[ChatMessage])
async def get_conversation_history(lead_id: str):
    """Get conversation history for a lead"""
    try:
        lead = await db.leads.find_one({"id": lead_id})
        if not lead:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        messages = await db.messages.find({
            "conversation_id": lead['conversation_id']
        }).sort("timestamp", 1).to_list(1000)
        
        # Convert ISO strings back to datetime objects
        for message in messages:
            if isinstance(message.get('timestamp'), str):
                message['timestamp'] = datetime.fromisoformat(message['timestamp'])
        
        return [ChatMessage(**message) for message in messages]
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/dashboard/stats")
async def get_dashboard_stats():
    """Get dashboard statistics"""
    try:
        total_leads = await db.leads.count_documents({})
        
        hot_leads = await db.leads.count_documents({"classification": "hot"})
        warm_leads = await db.leads.count_documents({"classification": "warm"})
        cold_leads = await db.leads.count_documents({"classification": "cold"})
        
        avg_score_pipeline = [
            {"$match": {"score": {"$exists": True, "$ne": None}}},
            {"$group": {"_id": None, "avg_score": {"$avg": "$score"}}}
        ]
        avg_score_result = await db.leads.aggregate(avg_score_pipeline).to_list(1)
        avg_score = round(avg_score_result[0]['avg_score'], 1) if avg_score_result else 0
        
        # Voice call statistics
        total_calls = await db.voice_calls.count_documents({})
        completed_calls = await db.voice_calls.count_documents({"status": "ended"})
        
        return {
            "total_leads": total_leads,
            "hot_leads": hot_leads,
            "warm_leads": warm_leads,
            "cold_leads": cold_leads,
            "average_score": avg_score,
            "total_voice_calls": total_calls,
            "completed_calls": completed_calls
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Voice Call Endpoints
@api_router.post("/voice/agent/create")
async def create_voice_agent():
    """Create a new Retell voice agent"""
    try:
        agent_id = await create_retell_voice_agent()
        return {"success": True, "agent_id": agent_id}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.post("/voice/calls/outbound")
async def make_outbound_call(call_request: OutboundCallRequest):
    """Make an outbound call to a lead"""
    if not retell_client:
        raise HTTPException(status_code=500, detail="Retell client not initialized")
    
    try:
        # Get lead details
        lead = await db.leads.find_one({"id": call_request.lead_id})
        if not lead:
            raise HTTPException(status_code=404, detail="Lead not found")
        
        # Create call record
        voice_call = VoiceCall(
            lead_id=call_request.lead_id,
            phone_number=call_request.phone_number,
            direction="outbound"
        )
        
        # Save call record to database
        call_dict = voice_call.dict()
        call_dict['created_at'] = call_dict['created_at'].isoformat()
        await db.voice_calls.insert_one(call_dict)
        
        # Get or create agent (you'll need to store the agent_id)
        # For now, we'll create a new agent each time (in production, store and reuse)
        agent_id = await create_retell_voice_agent()
        
        # Prepare dynamic variables for personalization
        dynamic_variables = {
            "lead_name": lead.get("name", "there"),
            "property_type": lead.get("property_type", "property"),
            "location": lead.get("location", "your area")
        }
        
        # Make the call using Retell
        call_response = retell_client.call.create_phone_call(
            from_number=call_request.from_number or "+12345678901",  # Default number
            to_number=call_request.phone_number,
            override_agent_id=agent_id,
            retell_llm_dynamic_variables=dynamic_variables
        )
        
        # Update call record with Retell call ID
        await db.voice_calls.update_one(
            {"id": voice_call.id},
            {"$set": {
                "retell_call_id": call_response.call_id,
                "status": "initiated"
            }}
        )
        
        return {
            "success": True,
            "call_id": voice_call.id,
            "retell_call_id": call_response.call_id,
            "status": "initiated"
        }
        
    except Exception as e:
        logging.error(f"Outbound call error: {e}")
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/voice/calls/{call_id}")
async def get_call_details(call_id: str):
    """Get details of a voice call"""
    try:
        call = await db.voice_calls.find_one({"id": call_id})
        if not call:
            raise HTTPException(status_code=404, detail="Call not found")
        
        # Convert ISO strings back to datetime objects
        if isinstance(call.get('created_at'), str):
            call['created_at'] = datetime.fromisoformat(call['created_at'])
        if isinstance(call.get('ended_at'), str) and call.get('ended_at'):
            call['ended_at'] = datetime.fromisoformat(call['ended_at'])
            
        return VoiceCall(**call)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@api_router.get("/voice/calls")
async def get_voice_calls():
    """Get all voice calls"""
    try:
        calls = await db.voice_calls.find().sort("created_at", -1).to_list(100)
        
        # Convert ISO strings back to datetime objects
        for call in calls:
            if isinstance(call.get('created_at'), str):
                call['created_at'] = datetime.fromisoformat(call['created_at'])
            if isinstance(call.get('ended_at'), str) and call.get('ended_at'):
                call['ended_at'] = datetime.fromisoformat(call['ended_at'])
        
        return [VoiceCall(**call) for call in calls]
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Webhook Endpoints
@api_router.post("/webhooks/retell")
async def handle_retell_webhook(request: Request):
    """Handle webhooks from Retell AI"""
    try:
        body = await request.body()
        body_str = body.decode()
        signature = request.headers.get("X-Retell-Signature", "")
        
        # Verify webhook signature
        if not verify_webhook_signature(body_str, signature):
            logging.warning("Invalid webhook signature")
            return JSONResponse(status_code=401, content={"error": "Invalid signature"})
        
        # Parse webhook data
        webhook_data = json.loads(body_str)
        event = webhook_data.get("event")
        call_data = webhook_data.get("call", {})
        
        retell_call_id = call_data.get("call_id")
        
        if event == "call_started":
            await handle_call_started(retell_call_id, call_data)
        elif event == "call_ended":
            await handle_call_ended(retell_call_id, call_data)
        elif event == "call_analyzed":
            await handle_call_analyzed(retell_call_id, call_data)
        
        return JSONResponse(status_code=200, content={"status": "received"})
        
    except Exception as e:
        logging.error(f"Webhook error: {e}")
        return JSONResponse(status_code=500, content={"error": str(e)})

async def handle_call_started(retell_call_id: str, call_data: Dict[str, Any]):
    """Handle call started event"""
    try:
        await db.voice_calls.update_one(
            {"retell_call_id": retell_call_id},
            {"$set": {"status": "connected"}}
        )
        logging.info(f"Call started: {retell_call_id}")
    except Exception as e:
        logging.error(f"Error handling call_started: {e}")

async def handle_call_ended(retell_call_id: str, call_data: Dict[str, Any]):
    """Handle call ended event"""
    try:
        duration_ms = call_data.get("end_timestamp", 0) - call_data.get("start_timestamp", 0)
        
        update_data = {
            "status": "ended",
            "duration_ms": duration_ms,
            "transcript": call_data.get("transcript", ""),
            "recording_url": call_data.get("recording_url", ""),
            "disconnection_reason": call_data.get("disconnection_reason", ""),
            "ended_at": datetime.now(timezone.utc).isoformat()
        }
        
        await db.voice_calls.update_one(
            {"retell_call_id": retell_call_id},
            {"$set": update_data}
        )
        
        # Get the lead ID and update lead with call information
        voice_call = await db.voice_calls.find_one({"retell_call_id": retell_call_id})
        if voice_call:
            await process_call_for_lead_qualification(voice_call, call_data)
        
        logging.info(f"Call ended: {retell_call_id}, Duration: {duration_ms}ms")
    except Exception as e:
        logging.error(f"Error handling call_ended: {e}")

async def handle_call_analyzed(retell_call_id: str, call_data: Dict[str, Any]):
    """Handle call analyzed event"""
    try:
        call_analysis = call_data.get("call_analysis", {})
        
        await db.voice_calls.update_one(
            {"retell_call_id": retell_call_id},
            {"$set": {"call_analysis": call_analysis}}
        )
        
        logging.info(f"Call analyzed: {retell_call_id}")
    except Exception as e:
        logging.error(f"Error handling call_analyzed: {e}")

async def process_call_for_lead_qualification(voice_call: Dict[str, Any], call_data: Dict[str, Any]):
    """Process completed call to update lead qualification"""
    try:
        transcript = call_data.get("transcript", "").lower()
        lead_id = voice_call.get("lead_id")
        
        if not lead_id or not transcript:
            return
        
        # Extract qualification data from transcript using simple keyword matching
        # In production, you'd use more sophisticated NLP
        qualification_updates = {}
        
        # Budget extraction
        if "budget" in transcript or "price" in transcript or "$" in transcript:
            if "500k" in transcript or "500,000" in transcript or "500000" in transcript:
                qualification_updates["budget"] = "Around $500,000"
            elif "400k" in transcript or "400,000" in transcript:
                qualification_updates["budget"] = "Around $400,000"
            elif "million" in transcript:
                qualification_updates["budget"] = "Over $1 million"
        
        # Timeline extraction
        if "asap" in transcript or "immediately" in transcript or "urgent" in transcript:
            qualification_updates["timeline"] = "Immediately"
        elif "month" in transcript:
            qualification_updates["timeline"] = "Within a few months"
        elif "year" in transcript:
            qualification_updates["timeline"] = "Within a year"
        
        # Pre-approval extraction
        if "pre-approved" in transcript or "pre approved" in transcript:
            qualification_updates["pre_approved"] = True
        elif "not approved" in transcript or "no approval" in transcript:
            qualification_updates["pre_approved"] = False
        
        # Motivation extraction
        if "moving" in transcript or "relocating" in transcript:
            qualification_updates["motivation"] = "Relocation"
        elif "marriage" in transcript or "married" in transcript or "wedding" in transcript:
            qualification_updates["motivation"] = "Marriage/Family"
        elif "investment" in transcript:
            qualification_updates["motivation"] = "Investment"
        elif "upgrade" in transcript or "bigger" in transcript:
            qualification_updates["motivation"] = "Upgrade home"
        
        # Update lead if we extracted any data
        if qualification_updates:
            # Calculate new score
            lead = await db.leads.find_one({"id": lead_id})
            if lead:
                current_lead_data = dict(lead)
                current_lead_data.update(qualification_updates)
                score, classification = calculate_lead_score(current_lead_data)
                
                qualification_updates.update({
                    'score': score,
                    'classification': classification,
                    'status': 'qualified',
                    'updated_at': datetime.now(timezone.utc).isoformat()
                })
                
                await db.leads.update_one(
                    {"id": lead_id},
                    {"$set": qualification_updates}
                )
                
                logging.info(f"Updated lead {lead_id} from voice call with score {score}")
        
    except Exception as e:
        logging.error(f"Error processing call qualification: {e}")

# Add root endpoint for health check
@app.get("/")
async def root():
    return {"message": "Real Estate Lead Qualifier API", "status": "running"}

@api_router.get("/")
async def api_root():
    return {"message": "Real Estate Lead Qualifier API", "status": "running", "version": "1.0"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
