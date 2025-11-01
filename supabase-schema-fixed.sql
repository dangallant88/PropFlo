-- PropFlo AI - Real Estate Lead Qualifier Database Schema (Fixed)
-- Run this in your Supabase SQL Editor

-- Create leads table
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    property_type TEXT NOT NULL CHECK (property_type IN ('buying', 'selling')),
    location TEXT,
    budget TEXT,
    timeline TEXT,
    motivation TEXT,
    pre_approved BOOLEAN,
    score INTEGER CHECK (score >= 1 AND score <= 10),
    classification TEXT CHECK (classification IN ('hot', 'warm', 'cold')),
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'qualifying', 'qualified')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create messages table for chat conversations
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    sender TEXT NOT NULL CHECK (sender IN ('user', 'ai')),
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create voice_calls table for Retell integration
CREATE TABLE IF NOT EXISTS public.voice_calls (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    retell_call_id TEXT,
    phone_number TEXT NOT NULL,
    direction TEXT NOT NULL CHECK (direction IN ('inbound', 'outbound')),
    status TEXT DEFAULT 'initiated' CHECK (status IN ('initiated', 'ringing', 'connected', 'ended')),
    duration_ms INTEGER,
    transcript TEXT,
    recording_url TEXT,
    call_analysis JSONB,
    disconnection_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ended_at TIMESTAMP WITH TIME ZONE
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.voice_calls ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for leads
CREATE POLICY "Enable read access for users based on user_id" ON public.leads
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Enable insert access for users based on user_id" ON public.leads
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Enable update access for users based on user_id" ON public.leads
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Enable delete access for users based on user_id" ON public.leads
    FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for messages
CREATE POLICY "Enable read access for messages based on user_id" ON public.messages
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Enable insert access for messages based on user_id" ON public.messages
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for voice_calls
CREATE POLICY "Enable read access for voice_calls based on user_id" ON public.voice_calls
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Enable insert access for voice_calls based on user_id" ON public.voice_calls
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Enable update access for voice_calls based on user_id" ON public.voice_calls
    FOR UPDATE USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_leads_user_id ON public.leads(user_id);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_classification ON public.leads(classification);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads(status);

CREATE INDEX IF NOT EXISTS idx_messages_user_id ON public.messages(user_id);
CREATE INDEX IF NOT EXISTS idx_messages_lead_id ON public.messages(lead_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON public.messages(created_at);

CREATE INDEX IF NOT EXISTS idx_voice_calls_user_id ON public.voice_calls(user_id);
CREATE INDEX IF NOT EXISTS idx_voice_calls_lead_id ON public.voice_calls(lead_id);
CREATE INDEX IF NOT EXISTS idx_voice_calls_created_at ON public.voice_calls(created_at DESC);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for leads updated_at
DROP TRIGGER IF EXISTS set_updated_at ON public.leads;
CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.leads
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();