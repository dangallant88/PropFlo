#!/usr/bin/env python3
"""
Comprehensive Backend Testing for Real Estate Lead Qualifier API
Tests all backend endpoints and functionality including AI integration
"""

import asyncio
import aiohttp
import json
import sys
import os
from datetime import datetime
import uuid

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None

BACKEND_URL = get_backend_url()
if not BACKEND_URL:
    print("ERROR: Could not get REACT_APP_BACKEND_URL from frontend/.env")
    sys.exit(1)

API_BASE = f"{BACKEND_URL}/api"

class TestResults:
    def __init__(self):
        self.passed = 0
        self.failed = 0
        self.errors = []
        self.test_data = {}

    def log_pass(self, test_name):
        self.passed += 1
        print(f"✅ PASS: {test_name}")

    def log_fail(self, test_name, error):
        self.failed += 1
        self.errors.append(f"{test_name}: {error}")
        print(f"❌ FAIL: {test_name} - {error}")

    def summary(self):
        total = self.passed + self.failed
        print(f"\n{'='*60}")
        print(f"TEST SUMMARY: {self.passed}/{total} tests passed")
        print(f"{'='*60}")
        if self.errors:
            print("FAILURES:")
            for error in self.errors:
                print(f"  - {error}")
        return self.failed == 0

async def test_api_health_check(session, results):
    """Test basic API health check"""
    try:
        async with session.get(f"{API_BASE}/") as response:
            if response.status == 404:
                # Try without trailing slash
                async with session.get(API_BASE) as response2:
                    if response2.status == 200:
                        results.log_pass("API Health Check")
                        return
            elif response.status == 200:
                results.log_pass("API Health Check")
                return
            
            results.log_fail("API Health Check", f"Expected 200, got {response.status}")
    except Exception as e:
        results.log_fail("API Health Check", str(e))

async def test_create_lead(session, results):
    """Test lead creation with valid data"""
    try:
        lead_data = {
            "name": "John Smith",
            "email": "john.smith@email.com",
            "phone": "+1-555-0123",
            "property_type": "buying",
            "location": "Downtown Seattle"
        }
        
        async with session.post(f"{API_BASE}/leads", json=lead_data) as response:
            if response.status == 200:
                data = await response.json()
                
                # Validate response structure
                required_fields = ['id', 'name', 'email', 'phone', 'property_type', 'status', 'created_at']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    results.log_fail("Lead Creation", f"Missing fields: {missing_fields}")
                    return
                
                # Validate default values
                if data['status'] != 'new':
                    results.log_fail("Lead Creation", f"Expected status 'new', got '{data['status']}'")
                    return
                
                if data['score'] is not None:
                    results.log_fail("Lead Creation", f"Expected score null, got {data['score']}")
                    return
                
                if data['classification'] is not None:
                    results.log_fail("Lead Creation", f"Expected classification null, got {data['classification']}")
                    return
                
                # Store lead ID for other tests
                results.test_data['lead_id'] = data['id']
                results.test_data['conversation_id'] = data['conversation_id']
                results.log_pass("Lead Creation")
            else:
                error_text = await response.text()
                results.log_fail("Lead Creation", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Lead Creation", str(e))

async def test_get_leads(session, results):
    """Test retrieving all leads"""
    try:
        async with session.get(f"{API_BASE}/leads") as response:
            if response.status == 200:
                data = await response.json()
                
                if not isinstance(data, list):
                    results.log_fail("Get Leads", "Response should be a list")
                    return
                
                # Should have at least the lead we created
                if len(data) == 0:
                    results.log_fail("Get Leads", "No leads returned")
                    return
                
                # Validate lead structure
                lead = data[0]
                required_fields = ['id', 'name', 'email', 'phone', 'property_type', 'status']
                missing_fields = [field for field in required_fields if field not in lead]
                
                if missing_fields:
                    results.log_fail("Get Leads", f"Lead missing fields: {missing_fields}")
                    return
                
                results.log_pass("Get Leads")
            else:
                error_text = await response.text()
                results.log_fail("Get Leads", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Get Leads", str(e))

async def test_dashboard_stats(session, results):
    """Test dashboard statistics endpoint"""
    try:
        async with session.get(f"{API_BASE}/dashboard/stats") as response:
            if response.status == 200:
                data = await response.json()
                
                required_fields = ['total_leads', 'hot_leads', 'warm_leads', 'cold_leads', 'average_score']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    results.log_fail("Dashboard Stats", f"Missing fields: {missing_fields}")
                    return
                
                # Validate data types
                for field in ['total_leads', 'hot_leads', 'warm_leads', 'cold_leads']:
                    if not isinstance(data[field], int):
                        results.log_fail("Dashboard Stats", f"{field} should be integer")
                        return
                
                if not isinstance(data['average_score'], (int, float)):
                    results.log_fail("Dashboard Stats", "average_score should be numeric")
                    return
                
                # Should have at least 1 total lead from our creation test
                if data['total_leads'] < 1:
                    results.log_fail("Dashboard Stats", f"Expected at least 1 lead, got {data['total_leads']}")
                    return
                
                results.log_pass("Dashboard Stats")
            else:
                error_text = await response.text()
                results.log_fail("Dashboard Stats", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Dashboard Stats", str(e))

async def test_ai_chat_functionality(session, results):
    """Test AI chat integration with realistic real estate conversation"""
    if 'lead_id' not in results.test_data:
        results.log_fail("AI Chat Functionality", "No lead_id available from previous tests")
        return
    
    try:
        lead_id = results.test_data['lead_id']
        
        # Test realistic real estate conversation
        chat_messages = [
            "Hi, I'm interested in buying a home in Seattle. Can you help me?",
            "My budget is around $500,000 and I'm looking to buy within the next 3 months.",
            "I'm relocating for a new job and need to find something quickly. I'm pre-approved for a mortgage."
        ]
        
        for i, message in enumerate(chat_messages):
            chat_data = {
                "lead_id": lead_id,
                "message": message
            }
            
            async with session.post(f"{API_BASE}/chat", json=chat_data) as response:
                if response.status == 200:
                    data = await response.json()
                    
                    # Validate response structure
                    if 'message' not in data:
                        results.log_fail("AI Chat Functionality", f"Message {i+1}: Missing 'message' field")
                        return
                    
                    if 'lead_updated' not in data:
                        results.log_fail("AI Chat Functionality", f"Message {i+1}: Missing 'lead_updated' field")
                        return
                    
                    # AI should respond with something
                    if not data['message'] or len(data['message'].strip()) == 0:
                        results.log_fail("AI Chat Functionality", f"Message {i+1}: Empty AI response")
                        return
                    
                    # Check if response is contextual (contains real estate terms)
                    ai_response = data['message'].lower()
                    real_estate_terms = ['property', 'home', 'house', 'budget', 'location', 'mortgage', 'buying', 'real estate', 'relocating', 'job', 'pre-approved', 'approved']
                    if not any(term in ai_response for term in real_estate_terms):
                        print(f"  AI Response {i+1} (full): {data['message']}")
                        results.log_fail("AI Chat Functionality", f"Message {i+1}: AI response not contextual to real estate")
                        return
                    
                    print(f"  AI Response {i+1}: {data['message'][:100]}...")
                    
                else:
                    error_text = await response.text()
                    results.log_fail("AI Chat Functionality", f"Message {i+1} Status {response.status}: {error_text}")
                    return
        
        results.log_pass("AI Chat Functionality")
        
    except Exception as e:
        results.log_fail("AI Chat Functionality", str(e))

async def test_chat_history(session, results):
    """Test retrieving chat conversation history"""
    if 'lead_id' not in results.test_data:
        results.log_fail("Chat History", "No lead_id available from previous tests")
        return
    
    try:
        lead_id = results.test_data['lead_id']
        
        async with session.get(f"{API_BASE}/chat/{lead_id}/messages") as response:
            if response.status == 200:
                data = await response.json()
                
                if not isinstance(data, list):
                    results.log_fail("Chat History", "Response should be a list")
                    return
                
                # Should have messages from our chat test (at least 6: 3 user + 3 AI)
                if len(data) < 6:
                    results.log_fail("Chat History", f"Expected at least 6 messages, got {len(data)}")
                    return
                
                # Validate message structure
                for i, message in enumerate(data):
                    required_fields = ['id', 'lead_id', 'conversation_id', 'sender', 'message', 'timestamp']
                    missing_fields = [field for field in required_fields if field not in message]
                    
                    if missing_fields:
                        results.log_fail("Chat History", f"Message {i}: Missing fields {missing_fields}")
                        return
                    
                    if message['sender'] not in ['user', 'ai']:
                        results.log_fail("Chat History", f"Message {i}: Invalid sender '{message['sender']}'")
                        return
                
                # Check alternating pattern (user, ai, user, ai, ...)
                expected_senders = ['user', 'ai'] * (len(data) // 2)
                if len(data) % 2 == 1:
                    expected_senders.append('user')
                
                actual_senders = [msg['sender'] for msg in data]
                if actual_senders != expected_senders:
                    results.log_fail("Chat History", f"Expected alternating user/ai pattern, got {actual_senders}")
                    return
                
                results.log_pass("Chat History")
            else:
                error_text = await response.text()
                results.log_fail("Chat History", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Chat History", str(e))

async def test_lead_scoring(session, results):
    """Test that leads get properly scored and classified after AI conversations"""
    if 'lead_id' not in results.test_data:
        results.log_fail("Lead Scoring", "No lead_id available from previous tests")
        return
    
    try:
        lead_id = results.test_data['lead_id']
        
        # Get the updated lead after AI conversations
        async with session.get(f"{API_BASE}/leads/{lead_id}") as response:
            if response.status == 200:
                data = await response.json()
                
                # After AI conversations, lead should be updated with qualification data
                if data['score'] is None:
                    results.log_fail("Lead Scoring", "Lead score should be calculated after AI conversation")
                    return
                
                if data['classification'] is None:
                    results.log_fail("Lead Scoring", "Lead classification should be set after AI conversation")
                    return
                
                # Validate score range (1-10)
                if not isinstance(data['score'], int) or data['score'] < 1 or data['score'] > 10:
                    results.log_fail("Lead Scoring", f"Score should be 1-10, got {data['score']}")
                    return
                
                # Validate classification
                valid_classifications = ['hot', 'warm', 'cold']
                if data['classification'] not in valid_classifications:
                    results.log_fail("Lead Scoring", f"Invalid classification '{data['classification']}'")
                    return
                
                # Status should be updated from 'new'
                if data['status'] == 'new':
                    results.log_fail("Lead Scoring", "Lead status should be updated after AI conversation")
                    return
                
                # Check if qualification data was extracted
                qualification_fields = ['budget', 'timeline', 'motivation', 'pre_approved']
                extracted_fields = [field for field in qualification_fields if data.get(field) is not None]
                
                if len(extracted_fields) == 0:
                    results.log_fail("Lead Scoring", "No qualification data extracted from conversation")
                    return
                
                print(f"  Lead Score: {data['score']}/10")
                print(f"  Classification: {data['classification']}")
                print(f"  Status: {data['status']}")
                print(f"  Extracted fields: {extracted_fields}")
                
                results.log_pass("Lead Scoring")
            else:
                error_text = await response.text()
                results.log_fail("Lead Scoring", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Lead Scoring", str(e))

async def test_voice_agent_creation(session, results):
    """Test Retell voice agent creation"""
    try:
        async with session.post(f"{API_BASE}/voice/agent/create") as response:
            if response.status == 200:
                data = await response.json()
                
                # Validate response structure
                if 'success' not in data:
                    results.log_fail("Voice Agent Creation", "Missing 'success' field")
                    return
                
                if 'agent_id' not in data:
                    results.log_fail("Voice Agent Creation", "Missing 'agent_id' field")
                    return
                
                if not data['success']:
                    results.log_fail("Voice Agent Creation", "Agent creation not successful")
                    return
                
                if not data['agent_id'] or len(data['agent_id'].strip()) == 0:
                    results.log_fail("Voice Agent Creation", "Empty agent_id returned")
                    return
                
                # Store agent_id for other tests
                results.test_data['agent_id'] = data['agent_id']
                print(f"  Created Agent ID: {data['agent_id']}")
                results.log_pass("Voice Agent Creation")
                
            else:
                error_text = await response.text()
                results.log_fail("Voice Agent Creation", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Voice Agent Creation", str(e))

async def test_dashboard_stats_with_voice(session, results):
    """Test dashboard statistics includes voice call metrics"""
    try:
        async with session.get(f"{API_BASE}/dashboard/stats") as response:
            if response.status == 200:
                data = await response.json()
                
                # Check for voice call fields
                voice_fields = ['total_voice_calls', 'completed_calls']
                missing_fields = [field for field in voice_fields if field not in data]
                
                if missing_fields:
                    results.log_fail("Dashboard Stats with Voice", f"Missing voice fields: {missing_fields}")
                    return
                
                # Validate data types
                for field in voice_fields:
                    if not isinstance(data[field], int):
                        results.log_fail("Dashboard Stats with Voice", f"{field} should be integer")
                        return
                
                print(f"  Total Voice Calls: {data['total_voice_calls']}")
                print(f"  Completed Calls: {data['completed_calls']}")
                results.log_pass("Dashboard Stats with Voice")
                
            else:
                error_text = await response.text()
                results.log_fail("Dashboard Stats with Voice", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Dashboard Stats with Voice", str(e))

async def test_outbound_call_initiation(session, results):
    """Test outbound call initiation with valid lead data"""
    if 'lead_id' not in results.test_data:
        results.log_fail("Outbound Call Initiation", "No lead_id available from previous tests")
        return
    
    try:
        lead_id = results.test_data['lead_id']
        
        call_data = {
            "lead_id": lead_id,
            "phone_number": "+1-555-0123",
            "from_number": "+1-555-9999"
        }
        
        async with session.post(f"{API_BASE}/voice/calls/outbound", json=call_data) as response:
            if response.status == 200:
                data = await response.json()
                
                # Validate response structure
                required_fields = ['success', 'call_id', 'retell_call_id', 'status']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    results.log_fail("Outbound Call Initiation", f"Missing fields: {missing_fields}")
                    return
                
                if not data['success']:
                    results.log_fail("Outbound Call Initiation", "Call initiation not successful")
                    return
                
                if data['status'] != 'initiated':
                    results.log_fail("Outbound Call Initiation", f"Expected status 'initiated', got '{data['status']}'")
                    return
                
                # Store call_id for other tests
                results.test_data['call_id'] = data['call_id']
                results.test_data['retell_call_id'] = data['retell_call_id']
                
                print(f"  Call ID: {data['call_id']}")
                print(f"  Retell Call ID: {data['retell_call_id']}")
                print(f"  Status: {data['status']}")
                results.log_pass("Outbound Call Initiation")
                
            else:
                error_text = await response.text()
                results.log_fail("Outbound Call Initiation", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Outbound Call Initiation", str(e))

async def test_voice_call_retrieval(session, results):
    """Test retrieving voice call history"""
    try:
        async with session.get(f"{API_BASE}/voice/calls") as response:
            if response.status == 200:
                data = await response.json()
                
                if not isinstance(data, list):
                    results.log_fail("Voice Call Retrieval", "Response should be a list")
                    return
                
                # Should have at least the call we created
                if len(data) == 0:
                    results.log_fail("Voice Call Retrieval", "No voice calls returned")
                    return
                
                # Validate call structure
                call = data[0]
                required_fields = ['id', 'lead_id', 'phone_number', 'direction', 'status', 'created_at']
                missing_fields = [field for field in required_fields if field not in call]
                
                if missing_fields:
                    results.log_fail("Voice Call Retrieval", f"Call missing fields: {missing_fields}")
                    return
                
                # Validate direction
                if call['direction'] not in ['inbound', 'outbound']:
                    results.log_fail("Voice Call Retrieval", f"Invalid direction '{call['direction']}'")
                    return
                
                print(f"  Retrieved {len(data)} voice calls")
                print(f"  Latest call: {call['id']} ({call['direction']}, {call['status']})")
                results.log_pass("Voice Call Retrieval")
                
            else:
                error_text = await response.text()
                results.log_fail("Voice Call Retrieval", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Voice Call Retrieval", str(e))

async def test_individual_call_details(session, results):
    """Test retrieving individual call details"""
    if 'call_id' not in results.test_data:
        results.log_fail("Individual Call Details", "No call_id available from previous tests")
        return
    
    try:
        call_id = results.test_data['call_id']
        
        async with session.get(f"{API_BASE}/voice/calls/{call_id}") as response:
            if response.status == 200:
                data = await response.json()
                
                # Validate call structure
                required_fields = ['id', 'lead_id', 'phone_number', 'direction', 'status', 'created_at']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    results.log_fail("Individual Call Details", f"Missing fields: {missing_fields}")
                    return
                
                # Validate call ID matches
                if data['id'] != call_id:
                    results.log_fail("Individual Call Details", f"Call ID mismatch: expected {call_id}, got {data['id']}")
                    return
                
                # Validate lead_id matches our test lead
                if 'lead_id' in results.test_data and data['lead_id'] != results.test_data['lead_id']:
                    results.log_fail("Individual Call Details", f"Lead ID mismatch")
                    return
                
                print(f"  Call Details: {data['id']} - {data['direction']} call to {data['phone_number']}")
                print(f"  Status: {data['status']}")
                results.log_pass("Individual Call Details")
                
            else:
                error_text = await response.text()
                results.log_fail("Individual Call Details", f"Status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Individual Call Details", str(e))

async def test_webhook_signature_verification(session, results):
    """Test webhook signature verification function"""
    try:
        import hashlib
        import hmac
        
        # Test data
        webhook_secret = "retell_webhook_secret_2024"
        test_body = '{"event": "call_started", "call": {"call_id": "test123"}}'
        
        # Generate correct signature
        expected_signature = hmac.new(
            webhook_secret.encode(),
            test_body.encode(),
            hashlib.sha256
        ).hexdigest()
        
        correct_signature = f"sha256={expected_signature}"
        
        # Test webhook endpoint with correct signature
        headers = {
            'X-Retell-Signature': correct_signature,
            'Content-Type': 'application/json'
        }
        
        async with session.post(f"{API_BASE}/webhooks/retell", 
                               data=test_body, 
                               headers=headers) as response:
            if response.status == 200:
                data = await response.json()
                if data.get('status') == 'received':
                    results.log_pass("Webhook Signature Verification - Valid")
                else:
                    results.log_fail("Webhook Signature Verification - Valid", f"Unexpected response: {data}")
            else:
                results.log_fail("Webhook Signature Verification - Valid", f"Status {response.status}")
        
        # Test with invalid signature
        invalid_headers = {
            'X-Retell-Signature': 'sha256=invalid_signature',
            'Content-Type': 'application/json'
        }
        
        async with session.post(f"{API_BASE}/webhooks/retell", 
                               data=test_body, 
                               headers=invalid_headers) as response:
            if response.status == 401:
                results.log_pass("Webhook Signature Verification - Invalid")
            else:
                results.log_fail("Webhook Signature Verification - Invalid", f"Expected 401, got {response.status}")
                
    except Exception as e:
        results.log_fail("Webhook Signature Verification", str(e))

async def test_retell_client_initialization(session, results):
    """Test that Retell client is properly initialized"""
    try:
        # We can test this indirectly by trying to create an agent
        # If the client is not initialized, agent creation should fail
        async with session.post(f"{API_BASE}/voice/agent/create") as response:
            if response.status == 200:
                data = await response.json()
                if data.get('success') and data.get('agent_id'):
                    results.log_pass("Retell Client Initialization")
                else:
                    results.log_fail("Retell Client Initialization", "Agent creation failed - client may not be initialized")
            elif response.status == 500:
                error_text = await response.text()
                if "Retell client not initialized" in error_text:
                    results.log_fail("Retell Client Initialization", "Retell client not initialized")
                else:
                    results.log_fail("Retell Client Initialization", f"Server error: {error_text}")
            else:
                error_text = await response.text()
                results.log_fail("Retell Client Initialization", f"Unexpected status {response.status}: {error_text}")
                
    except Exception as e:
        results.log_fail("Retell Client Initialization", str(e))

async def test_voice_call_edge_cases(session, results):
    """Test voice call edge cases and error handling"""
    try:
        # Test outbound call with non-existent lead
        fake_lead_id = str(uuid.uuid4())
        invalid_call_data = {
            "lead_id": fake_lead_id,
            "phone_number": "+1-555-0123"
        }
        
        async with session.post(f"{API_BASE}/voice/calls/outbound", json=invalid_call_data) as response:
            if response.status == 404:
                results.log_pass("Voice Edge Cases - Non-existent Lead")
            else:
                results.log_fail("Voice Edge Cases - Non-existent Lead", f"Expected 404, got {response.status}")
        
        # Test getting call details for non-existent call
        fake_call_id = str(uuid.uuid4())
        async with session.get(f"{API_BASE}/voice/calls/{fake_call_id}") as response:
            if response.status == 404:
                results.log_pass("Voice Edge Cases - Non-existent Call")
            else:
                results.log_fail("Voice Edge Cases - Non-existent Call", f"Expected 404, got {response.status}")
        
        # Test outbound call with invalid phone number
        if 'lead_id' in results.test_data:
            invalid_phone_data = {
                "lead_id": results.test_data['lead_id'],
                "phone_number": "invalid-phone"
            }
            
            async with session.post(f"{API_BASE}/voice/calls/outbound", json=invalid_phone_data) as response:
                # Should either reject with 400 or handle gracefully
                if response.status in [400, 422]:
                    results.log_pass("Voice Edge Cases - Invalid Phone")
                elif response.status == 200:
                    # If accepted, it should still create a call record
                    data = await response.json()
                    if data.get('success'):
                        results.log_pass("Voice Edge Cases - Invalid Phone (Accepted)")
                    else:
                        results.log_fail("Voice Edge Cases - Invalid Phone", "Call creation failed")
                else:
                    results.log_fail("Voice Edge Cases - Invalid Phone", f"Unexpected status {response.status}")
                    
    except Exception as e:
        results.log_fail("Voice Edge Cases", str(e))

async def test_edge_cases(session, results):
    """Test edge cases and error handling"""
    try:
        # Test invalid lead creation
        invalid_lead_data = {
            "name": "",  # Empty name
            "email": "invalid-email",  # Invalid email
            "phone": "",  # Empty phone
            "property_type": "invalid"  # Invalid property type
        }
        
        async with session.post(f"{API_BASE}/leads", json=invalid_lead_data) as response:
            # Should either reject with 400/422 or accept and handle gracefully
            if response.status in [400, 422]:
                results.log_pass("Edge Cases - Invalid Lead Creation")
            elif response.status == 200:
                # If accepted, check if data is handled properly
                data = await response.json()
                if data.get('name') == "" or data.get('email') == "invalid-email":
                    results.log_pass("Edge Cases - Invalid Lead Creation (Accepted)")
                else:
                    results.log_fail("Edge Cases - Invalid Lead Creation", "Invalid data was modified unexpectedly")
            else:
                results.log_fail("Edge Cases - Invalid Lead Creation", f"Unexpected status {response.status}")
        
        # Test chat with non-existent lead
        fake_lead_id = str(uuid.uuid4())
        chat_data = {
            "lead_id": fake_lead_id,
            "message": "Hello"
        }
        
        async with session.post(f"{API_BASE}/chat", json=chat_data) as response:
            if response.status == 404:
                results.log_pass("Edge Cases - Chat with Non-existent Lead")
            else:
                results.log_fail("Edge Cases - Chat with Non-existent Lead", f"Expected 404, got {response.status}")
        
        # Test getting messages for non-existent lead
        async with session.get(f"{API_BASE}/chat/{fake_lead_id}/messages") as response:
            if response.status == 404:
                results.log_pass("Edge Cases - Messages for Non-existent Lead")
            else:
                results.log_fail("Edge Cases - Messages for Non-existent Lead", f"Expected 404, got {response.status}")
                
    except Exception as e:
        results.log_fail("Edge Cases", str(e))

async def run_all_tests():
    """Run all backend tests including Retell AI Voice Agent integration"""
    print(f"Starting Real Estate Lead Qualifier API Tests with Voice Integration")
    print(f"Backend URL: {API_BASE}")
    print("="*60)
    
    results = TestResults()
    
    # Create HTTP session with timeout
    timeout = aiohttp.ClientTimeout(total=30)
    async with aiohttp.ClientSession(timeout=timeout) as session:
        # Run basic tests first (some depend on previous tests)
        await test_api_health_check(session, results)
        await test_create_lead(session, results)
        await test_get_leads(session, results)
        await test_dashboard_stats(session, results)
        await test_ai_chat_functionality(session, results)
        await test_chat_history(session, results)
        await test_lead_scoring(session, results)
        
        # Voice Agent Integration Tests
        print("\n" + "="*60)
        print("RETELL AI VOICE AGENT INTEGRATION TESTS")
        print("="*60)
        
        await test_retell_client_initialization(session, results)
        await test_voice_agent_creation(session, results)
        await test_dashboard_stats_with_voice(session, results)
        await test_outbound_call_initiation(session, results)
        await test_voice_call_retrieval(session, results)
        await test_individual_call_details(session, results)
        await test_webhook_signature_verification(session, results)
        await test_voice_call_edge_cases(session, results)
        
        # General edge cases
        await test_edge_cases(session, results)
    
    return results.summary()

if __name__ == "__main__":
    success = asyncio.run(run_all_tests())
    sys.exit(0 if success else 1)