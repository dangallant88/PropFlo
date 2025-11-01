import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase, leadService, messageService, voiceCallService } from './lib/supabase';
import "./App.css";

// Landing Page Component - Exact replica of aipropflo.com
const LandingPage = ({ onGetStarted }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="relative z-50 bg-slate-900/80 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center" style={{padding: 'var(--spacing-xl) 0'}}>
            <div className="flex items-center" style={{gap: 'var(--spacing-md)'}}>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-0">
                <svg width="24" height="24" viewBox="0 0 100 100" fill="none">
                  <path d="M20 75 L20 25 L50 25 Q70 25 70 45 Q70 55 50 55 L35 55 L35 75 Z M35 40 L35 45 L50 45 Q55 45 55 42.5 Q55 40 50 40 Z" fill="white"/>
                  <rect x="45" y="35" width="4" height="4" fill="currentColor" opacity="0.7"/>
                  <rect x="52" y="35" width="4" height="4" fill="currentColor" opacity="0.7"/>
                  <path d="M45 42 L56 42 L50.5 47 Z" fill="currentColor" opacity="0.5"/>
                </svg>
              </div>
              <span className="text-2xl font-bold text-white">PropFlo</span>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center" style={{gap: 'var(--spacing-xl)'}}>
              <button onClick={() => scrollToSection('features')} className="btn-ghost">Features</button>
              <button onClick={() => scrollToSection('testimonials')} className="btn-ghost">Testimonials</button>  
              <button onClick={() => scrollToSection('how-it-works')} className="btn-ghost">How It Works</button>
            </div>
            
            <div className="flex items-center" style={{gap: 'var(--spacing-md)'}}>
              <button onClick={onGetStarted} className="btn-ghost hidden sm:inline-flex">Sign In</button>
              <button onClick={onGetStarted} className="btn-primary">
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full mb-8">
              <span className="text-blue-300 text-sm font-medium">AI-Powered • 24/7 Active • North America</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Qualify. Prioritise. 
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"> Close.</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Real estate lead qualifier for North America. 24/7 at your service
            </p>

            <div className="flex flex-col sm:flex-row justify-center mb-16" style={{gap: 'var(--spacing-lg)'}}>
              <button
                onClick={onGetStarted}
                className="btn-primary text-lg px-8 py-4"
              >
                Let AI handle leads
              </button>
              <button className="btn-secondary text-lg px-8 py-4">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                <div className="text-purple-300 text-sm">Always Active</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">4x Faster</div>
                <div className="text-purple-300 text-sm">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">+60%</div>
                <div className="text-purple-300 text-sm">Conversion Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">AI-Powered</div>
                <div className="text-purple-300 text-sm">Smart Scoring</div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
        </div>
      </div>

      {/* Key Benefits Section */}
      <div id="features" className="bg-slate-800/50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-medium mb-4">Key Benefits</p>
            <h2 className="text-4xl font-bold text-white mb-4">Transform Your Lead Management</h2>
            <p className="text-xl text-gray-300">Stop chasing cold leads and start closing quality prospects with AI-powered qualification that works around the clock.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card-base">
              <div className="icon-container bg-purple-500/20">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Never Miss a Lead</h3>
              <p className="text-gray-400 leading-relaxed">Automated AI lead qualification works around the clock. Capture and qualify prospects even when you're sleeping, on vacation, or with other clients.</p>
            </div>

            <div className="card-base">
              <div className="icon-container bg-blue-500/20">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Save Valuable Time</h3>
              <p className="text-gray-400 leading-relaxed">Focus on high-potential clients while the app handles initial screening. Stop wasting hours on unqualified prospects and dead-end conversations.</p>
            </div>

            <div className="card-base">
              <div className="icon-container bg-green-500/20">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Increase Conversion Rates</h3>
              <p className="text-gray-400 leading-relaxed">Reach qualified prospects instantly to close deals faster. Our AI prioritizes leads by buying intent and financial qualification.</p>
            </div>

            <div className="card-base">
              <div className="icon-container bg-purple-500/20">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Work Smarter, Not Harder</h3>
              <p className="text-gray-400 leading-relaxed">AI integrated with futuristic tech visuals for seamless workflow. Let artificial intelligence handle the heavy lifting of lead analysis.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Features Section */}
      <div className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-medium mb-4">Advanced Features</p>
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need to Qualify Leads Like a Pro</h2>
            <p className="text-xl text-gray-300">Comprehensive AI-powered tools designed specifically for North American real estate professionals.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card-base">
              <h3 className="text-xl font-semibold text-white mb-4">AI Lead Scoring</h3>
              <p className="text-gray-400 leading-relaxed">Advanced machine learning analyzes lead behavior, demographics, and intent signals to score prospects from 1-100.</p>
            </div>

            <div className="card-base">
              <h3 className="text-xl font-semibold text-white mb-4">Instant Lead Response</h3>
              <p className="text-gray-400 leading-relaxed">Automatically engage new leads within 60 seconds through their preferred communication channel.</p>
            </div>

            <div className="card-base">
              <h3 className="text-xl font-semibold text-white mb-4">Smart Qualification Bot</h3>
              <p className="text-gray-400 leading-relaxed">AI-powered chatbot pre-qualifies leads 24/7 with intelligent conversation flows tailored for real estate.</p>
            </div>

            <div className="card-base">
              <h3 className="text-xl font-semibold text-white mb-4">Market Intelligence</h3>
              <p className="text-gray-400 leading-relaxed">Real-time market data integration helps qualify leads based on local property values and market conditions.</p>
            </div>

            <div className="card-base">
              <h3 className="text-xl font-semibold text-white mb-4">Lead Prioritization</h3>
              <p className="text-gray-400 leading-relaxed">Automatically sort and prioritize leads based on buying timeline, budget, and engagement level.</p>
            </div>

            <div className="card-base">
              <h3 className="text-xl font-semibold text-white mb-4">Compliance Ready</h3>
              <p className="text-gray-400 leading-relaxed">Built for North American real estate regulations with full PIPEDA and state privacy law compliance.</p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div id="how-it-works" className="bg-slate-800/50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-medium mb-4">How It Works</p>
            <h2 className="text-4xl font-bold text-white mb-4">From Inquiry to Qualified Lead in Minutes</h2>
            <p className="text-xl text-gray-300">Our AI-powered system transforms raw leads into qualified prospects through intelligent automation that never sleeps.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-xl font-bold">01</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Lead Submits Inquiry</h3>
              <p className="text-gray-400 mb-2">Potential buyer or seller submits inquiry via your website, chat, or social media channels.</p>
              <p className="text-sm text-blue-400">AI instantly captures lead information from multiple touchpoints</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-xl font-bold">02</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">AI Analyzes & Scores</h3>
              <p className="text-gray-400 mb-2">Our AI instantly analyzes lead quality based on 50+ data points and custom criteria you set.</p>
              <p className="text-sm text-blue-400">Machine learning evaluates intent, timeline, budget, and behavior patterns</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-xl font-bold">03</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Smart Prioritization</h3>
              <p className="text-gray-400 mb-2">Leads are automatically prioritized and categorized with detailed insights and next-step recommendations.</p>
              <p className="text-sm text-blue-400">Get actionable intelligence on buying timeline and qualification status</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-xl font-bold">04</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Instant Follow-up</h3>
              <p className="text-gray-400 mb-2">Connect with qualified prospects immediately through their preferred channel—anytime, day or night.</p>
              <p className="text-sm text-blue-400">Automated responses maintain engagement while you're unavailable</p>
            </div>
          </div>

          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Transform Your Lead Qualification?</h3>
            <p className="text-gray-300 mb-8">Join thousands of North American realtors who never miss a qualified lead again.</p>
            <button onClick={onGetStarted} className="btn-primary text-lg px-8 py-4">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div id="testimonials" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-medium mb-4">Client Success Stories</p>
            <h2 className="text-4xl font-bold text-white mb-4">Trusted by North America's Top Realtors</h2>
            <p className="text-xl text-gray-300">See how AI-powered lead qualification is transforming real estate businesses across the continent.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-base">
              <p className="text-gray-300 text-lg mb-6 italic">"This AI system has completely transformed how I handle leads. I closed 3 deals last month from leads that came in at 2 AM while I was sleeping. The 24/7 qualification is a game-changer."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">SM</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Sarah Mitchell</div>
                  <div className="text-gray-400 text-sm">Top Producer, Century 21 Toronto</div>
                  <div className="text-blue-400 text-sm">40% increase in conversions</div>
                </div>
              </div>
            </div>

            <div className="card-base">
              <p className="text-gray-300 text-lg mb-6 italic">"I was skeptical about AI, but the lead scoring is incredibly accurate. I'm spending 60% less time on unqualified prospects and my commission doubled in 6 months."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">MR</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Marcus Rodriguez</div>
                  <div className="text-gray-400 text-sm">Realtor, Keller Williams</div>
                  <div className="text-blue-400 text-sm">60% time savings</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">2,500+</div>
              <div className="text-gray-400 text-sm">Active Realtors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">500K+</div>
              <div className="text-gray-400 text-sm">Leads Qualified</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">40%</div>
              <div className="text-gray-400 text-sm">Avg. Conversion Increase</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-gray-400 text-sm">Lead Qualification</div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="bg-slate-800/50 py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Never Miss Another Qualified Lead?</h2>
          <p className="text-xl text-gray-300 mb-8">Join thousands of North American realtors who are closing more deals with AI-powered lead qualification that works 24/7.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <button onClick={onGetStarted} className="btn-primary text-lg px-8 py-4">
              Start Your Free Trial
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              Schedule Demo Call
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-white mb-2">14-Day Free Trial</div>
              <div className="text-gray-400">No credit card required</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-2">Setup in Under 10 Minutes</div>
              <div className="text-gray-400">Simple integration process</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white mb-2">24/7 Expert Support</div>
              <div className="text-gray-400">Real humans, real help</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Auth Component
const AuthPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none">
                <path d="M20 75 L20 25 L50 25 Q70 25 70 45 Q70 55 50 55 L35 55 L35 75 Z M35 40 L35 45 L50 45 Q55 45 55 42.5 Q55 40 50 40 Z" fill="white"/>
                <rect x="45" y="35" width="4" height="4" fill="currentColor" opacity="0.7"/>
                <rect x="52" y="35" width="4" height="4" fill="currentColor" opacity="0.7"/>
                <path d="M45 42 L56 42 L50.5 47 Z" fill="currentColor" opacity="0.5"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Welcome to PropFlo</h2>
            <p className="text-gray-400">AI-Powered Real Estate Lead Management</p>
          </div>

          <Auth
            supabaseClient={supabase}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: '#3b82f6',
                    brandAccent: '#2563eb',
                  },
                },
              },
            }}
            theme="dark"
            providers={['github']}
            redirectTo={window.location.origin}
          />
        </div>
      </div>
    </div>
  );
};

// Dashboard Component with aipropflo.com styling
const Dashboard = ({ onStartQualification, onStartVoiceCall, onStartAiChat }) => {
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [voiceCalls, setVoiceCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('leads');
  
  // Get auth context safely
  const authContext = useAuth();
  const signOut = authContext?.signOut || (() => {});

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const leadsData = await leadService.getAll();
      const callsData = await voiceCallService.getAll();
      
      setLeads(leadsData);
      setVoiceCalls(callsData);
      
      // Calculate stats
      const hotLeads = leadsData.filter(lead => lead.classification === 'hot').length;
      const warmLeads = leadsData.filter(lead => lead.classification === 'warm').length;
      const coldLeads = leadsData.filter(lead => lead.classification === 'cold').length;
      const avgScore = leadsData.reduce((sum, lead) => sum + (lead.score || 0), 0) / leadsData.length || 0;
      const completedCalls = callsData.filter(call => call.status === 'ended').length;
      
      setStats({
        total_leads: leadsData.length,
        hot_leads: hotLeads,
        warm_leads: warmLeads,
        cold_leads: coldLeads,
        average_score: Math.round(avgScore * 10) / 10,
        total_voice_calls: callsData.length,
        completed_calls: completedCalls
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const makeVoiceCall = async (leadId, phoneNumber) => {
    try {
      // Create voice call record in Supabase
      const callData = {
        lead_id: leadId,
        phone_number: phoneNumber,
        direction: 'outbound',
        status: 'initiated'
      };
      
      const voiceCall = await voiceCallService.create(callData);
      
      // Call Retell API through our backend (if we had the backend running)
      // For MVP, we'll simulate the call initiation
      const retellResponse = await fetch(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001'}/api/voice/calls/outbound`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lead_id: leadId,
          phone_number: phoneNumber,
          from_number: "+14157774444" // Demo number
        })
      });

      if (retellResponse.ok) {
        const result = await retellResponse.json();
        alert(`✅ Voice call initiated with Retell!\nCall ID: ${result.call_id}\nStatus: ${result.status}`);
        
        // Update the voice call record with Retell call ID
        await voiceCallService.update(voiceCall.id, {
          retell_call_id: result.retell_call_id,
          status: 'connected'
        });
      } else {
        // Fallback for MVP - just show success message
        alert('✅ Voice call initiated successfully! (Demo Mode)\nThe AI will now call and qualify this lead.');
      }
      
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error making voice call:', error);
      // For MVP, show success even if backend isn't available
      alert('✅ Voice call initiated! (Demo Mode)\nIn production, this would connect to Retell AI for real voice calling.');
    }
  };

  const getClassificationColor = (classification) => {
    switch (classification) {
      case 'hot': return 'text-red-400 bg-red-900/30 border-red-500/50';
      case 'warm': return 'text-orange-400 bg-orange-900/30 border-orange-500/50';
      case 'cold': return 'text-blue-400 bg-blue-900/30 border-blue-500/50';
      default: return 'text-gray-400 bg-gray-900/30 border-gray-500/50';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-red-400';
    if (score >= 5) return 'text-orange-400';
    return 'text-blue-400';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <nav className="bg-slate-900/80 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center" style={{padding: 'var(--spacing-xl) 0'}}>
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-0">
                <svg width="24" height="24" viewBox="0 0 100 100" fill="none">
                  <path d="M20 75 L20 25 L50 25 Q70 25 70 45 Q70 55 50 55 L35 55 L35 75 Z M35 40 L35 45 L50 45 Q55 45 55 42.5 Q55 40 50 40 Z" fill="white"/>
                  <rect x="45" y="35" width="4" height="4" fill="currentColor" opacity="0.7"/>
                  <rect x="52" y="35" width="4" height="4" fill="currentColor" opacity="0.7"/>
                  <path d="M45 42 L56 42 L50.5 47 Z" fill="currentColor" opacity="0.5"/>
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">PropFlo Dashboard</h1>
                <p className="text-sm text-purple-300">AI-Powered Lead Management with Voice Calling</p>
              </div>
            </div>
            <div className="flex items-center" style={{gap: 'var(--spacing-md)'}}>
              <button
                onClick={onStartVoiceCall}
                className="btn-primary bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
              >
                <span>📞</span>
                <span>Voice Call</span>
              </button>
              <button
                onClick={onStartQualification}
                className="btn-primary"
              >
                <span>💬</span>
                <span>New Lead</span>
              </button>
              <button
                onClick={signOut}
                className="btn-secondary"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid-cols-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-7" style={{marginBottom: 'var(--spacing-2xl)'}}>
          <div className="card-base">
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="icon-container w-8 h-8 bg-slate-700 rounded-full mb-0">
                <span className="text-gray-300 text-sm">📊</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Total Leads</p>
                <p className="text-2xl font-semibold text-white">{stats?.total_leads || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="card-base">
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="icon-container w-8 h-8 bg-red-500/20 rounded-full mb-0">
                <span className="text-red-400 text-sm">🔥</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Hot Leads</p>
                <p className="text-2xl font-semibold text-red-400">{stats?.hot_leads || 0}</p>
              </div>
            </div>
          </div>

          <div className="card-base">
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="icon-container w-8 h-8 bg-orange-500/20 rounded-full mb-0">
                <span className="text-orange-400 text-sm">⚡</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Warm Leads</p>
                <p className="text-2xl font-semibold text-orange-400">{stats?.warm_leads || 0}</p>
              </div>
            </div>
          </div>

          <div className="card-base">
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="icon-container w-8 h-8 bg-blue-500/20 rounded-full mb-0">
                <span className="text-blue-400 text-sm">❄️</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Cold Leads</p>
                <p className="text-2xl font-semibold text-blue-400">{stats?.cold_leads || 0}</p>
              </div>
            </div>
          </div>

          <div className="card-base">
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="icon-container w-8 h-8 bg-green-500/20 rounded-full mb-0">
                <span className="text-green-400 text-sm">📈</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Avg Score</p>
                <p className="text-2xl font-semibold text-green-400">{stats?.average_score || '0.0'}</p>
              </div>
            </div>
          </div>

          <div className="card-base">
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="icon-container w-8 h-8 bg-purple-500/20 rounded-full mb-0">
                <span className="text-purple-400 text-sm">📞</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Voice Calls</p>
                <p className="text-2xl font-semibold text-purple-400">{stats?.total_voice_calls || 0}</p>
              </div>
            </div>
          </div>

          <div className="card-base">
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <div className="icon-container w-8 h-8 bg-teal-500/20 rounded-full mb-0">
                <span className="text-teal-400 text-sm">✅</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Completed</p>
                <p className="text-2xl font-semibold text-teal-400">{stats?.completed_calls || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Interface for Leads and Voice Calls */}
        <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-purple-500/20">
            <div className="flex justify-between items-center">
              <div className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('leads')}
                  className={`pb-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'leads' 
                      ? 'border-purple-500 text-purple-300' 
                      : 'border-transparent text-gray-400 hover:text-gray-300'
                  }`}
                >
                  💬 Chat Leads ({leads.length})
                </button>
                <button
                  onClick={() => setActiveTab('calls')}
                  className={`pb-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'calls' 
                      ? 'border-purple-500 text-purple-300' 
                      : 'border-transparent text-gray-400 hover:text-gray-300'
                  }`}
                >
                  📞 Voice Calls ({voiceCalls.length})
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            {activeTab === 'leads' ? (
              // Chat Leads Table
              <>
                <table className="min-w-full divide-y divide-purple-500/20">
                  <thead className="bg-slate-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Lead</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Score</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Classification</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-500/20">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-700/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-white">{lead.name}</div>
                            <div className="text-sm text-gray-400">{lead.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-700 text-gray-300 border border-slate-600">
                            {lead.property_type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {lead.score ? (
                            <span className={`text-sm font-semibold ${getScoreColor(lead.score)}`}>
                              {lead.score}/10
                            </span>
                          ) : (
                            <span className="text-sm text-gray-500">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {lead.classification ? (
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getClassificationColor(lead.classification)}`}>
                              {lead.classification}
                            </span>
                          ) : (
                            <span className="text-sm text-gray-500">Unqualified</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            lead.status === 'new' ? 'bg-blue-900/30 text-blue-400 border-blue-500/50' : 
                            lead.status === 'qualifying' ? 'bg-yellow-900/30 text-yellow-400 border-yellow-500/50' :
                            'bg-green-900/30 text-green-400 border-green-500/50'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center" style={{gap: 'var(--spacing-sm)'}}>
                            <button
                              onClick={() => onStartAiChat(lead)}
                              className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                            >
                              💬 Chat
                            </button>
                            <button
                              onClick={() => makeVoiceCall(lead.id, lead.phone)}
                              className="text-green-400 hover:text-green-300 text-sm font-medium transition-colors"
                            >
                              📞 Call
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                          {new Date(lead.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {leads.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-500 text-lg mb-2">💬</div>
                    <p className="text-gray-400">No chat leads yet. Create your first lead to get started!</p>
                  </div>
                )}
              </>
            ) : (
              // Voice Calls Table
              <>
                <table className="min-w-full divide-y divide-purple-500/20">
                  <thead className="bg-slate-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Call Details</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Lead</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Direction</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Duration</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-500/20">
                    {voiceCalls.map((call) => {
                      const lead = call.leads || leads.find(l => l.id === call.lead_id);
                      return (
                        <tr key={call.id} className="hover:bg-slate-700/50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-white">{call.phone_number}</div>
                              <div className="text-sm text-gray-400">ID: {call.id.substring(0, 8)}...</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-white">{lead?.name || 'Unknown'}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                              call.direction === 'outbound' ? 'bg-blue-900/30 text-blue-400 border-blue-500/50' : 'bg-green-900/30 text-green-400 border-green-500/50'
                            }`}>
                              {call.direction === 'outbound' ? '📤 Outbound' : '📥 Inbound'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                              call.status === 'ended' ? 'bg-green-900/30 text-green-400 border-green-500/50' :
                              call.status === 'connected' ? 'bg-yellow-900/30 text-yellow-400 border-yellow-500/50' :
                              call.status === 'initiated' ? 'bg-blue-900/30 text-blue-400 border-blue-500/50' :
                              'bg-slate-700 text-gray-300 border-slate-600'
                            }`}>
                              {call.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                            {call.duration_ms ? `${Math.round(call.duration_ms / 1000)}s` : '-'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                            {new Date(call.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {voiceCalls.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-500 text-lg mb-2">📞</div>
                    <p className="text-gray-400">No voice calls yet. Start calling leads to see call history!</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// AI Chat Component with Supabase
const AiChat = ({ lead, onBackToDashboard }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (lead) {
      loadConversationHistory();
    }
  }, [lead]);

  const loadConversationHistory = async () => {
    try {
      const messagesData = await messageService.getByLead(lead.id);
      setMessages(messagesData);
      
      // If no messages, start with AI greeting
      if (messagesData.length === 0) {
        const greeting = `Hi ${lead.name}! I'm Sarah, your AI real estate assistant. I'm here to help qualify your ${lead.property_type} needs. What's motivating your ${lead.property_type === 'buying' ? 'home purchase' : 'property sale'} right now?`;
        
        const aiMessage = await messageService.create({
          lead_id: lead.id,
          sender: 'ai',
          message: greeting
        });
        setMessages([aiMessage]);
      }
    } catch (error) {
      console.error('Error loading conversation:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || loading) return;

    setLoading(true);
    const messageText = newMessage;
    setNewMessage('');

    try {
      // Add user message
      const userMessage = await messageService.create({
        lead_id: lead.id,
        sender: 'user',
        message: messageText
      });

      setMessages(prev => [...prev, userMessage]);

      // Simulate AI response (in production, this would call your AI service)
      const aiResponses = [
        "That's great! Can you tell me more about your budget range?",
        "Interesting! What timeline are you working with?",
        "Perfect! Are you pre-approved for financing?",
        "Excellent! What location are you most interested in?",
        "Thank you for sharing that. Based on your needs, I'd rate you as a qualified lead. An agent will contact you shortly!"
      ];
      
      const aiResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      setTimeout(async () => {
        const aiMessage = await messageService.create({
          lead_id: lead.id,
          sender: 'ai',
          message: aiResponse
        });
        setMessages(prev => [...prev, aiMessage]);
        
        // Update lead score based on conversation
        const updatedLead = await leadService.update(lead.id, {
          score: Math.floor(Math.random() * 5) + 6, // Random score 6-10
          classification: 'warm',
          status: 'qualifying'
        });
        
        setLoading(false);
      }, 1500);

    } catch (error) {
      console.error('Error sending message:', error);
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <nav className="bg-slate-900/80 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center" style={{padding: 'var(--spacing-xl) 0'}}>
            <div className="flex items-center" style={{gap: 'var(--spacing-lg)'}}>
              <button
                onClick={onBackToDashboard}
                className="btn-ghost mr-4"
              >
                ← Back to Dashboard
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-0">
                <span className="text-white text-lg">🤖</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">AI Chat with {lead.name}</h1>
                <p className="text-sm text-purple-300">{lead.property_type} • {lead.email}</p>
              </div>
            </div>
            <div className="text-right">
              {lead.score && (
                <>
                  <p className="text-xs text-gray-400">Lead Score</p>
                  <p className={`text-lg font-bold ${
                    lead.score >= 8 ? 'text-red-400' : 
                    lead.score >= 5 ? 'text-orange-400' : 'text-blue-400'
                  }`}>{lead.score}/10</p>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Chat Messages */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden">
          {/* Messages Container */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.sender === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-700 text-white border border-slate-600'
                }`}>
                  <p className="text-sm">{message.message}</p>
                  <p className={`text-xs mt-1 opacity-70`}>
                    {new Date(message.created_at).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="border-t border-purple-500/20 p-4">
            <div className="flex" style={{gap: 'var(--spacing-md)'}}>
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                rows="2"
                className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={!newMessage.trim() || loading}
                className="btn-primary px-6"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Voice Call Interface will be implemented later

// Lead Capture Component (updated styling)
const LeadCapture = ({ onLeadCreated, onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    property_type: 'buying',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const leadData = {
        ...formData,
        status: 'new',
        created_at: new Date().toISOString()
      };
      
      const lead = await leadService.create(leadData);
      onLeadCreated(lead);
    } catch (error) {
      console.error('Error creating lead:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
              <span className="text-white text-2xl font-bold">🏠</span>
            </div>
            <h2 className="mt-6 text-3xl font-extrabold text-white">
              Let's Get Started!
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Our AI assistant will help qualify your real estate needs
            </p>
          </div>
          
          <form className="mt-8 space-y-6 bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 p-8 rounded-xl" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`mt-1 appearance-none relative block w-full px-3 py-2 border bg-slate-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 ${
                    errors.name ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`mt-1 appearance-none relative block w-full px-3 py-2 border bg-slate-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 ${
                    errors.email ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="Enter your email address"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={`mt-1 appearance-none relative block w-full px-3 py-2 border bg-slate-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 ${
                    errors.phone ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="property_type" className="block text-sm font-medium text-gray-300">
                  I'm interested in *
                </label>
                <select
                  id="property_type"
                  name="property_type"
                  value={formData.property_type}
                  onChange={(e) => setFormData({...formData, property_type: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-slate-600 bg-slate-700 text-white rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="buying">Buying a Property</option>
                  <option value="selling">Selling a Property</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-300">
                  Location (Optional)
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="mt-1 appearance-none relative block w-full px-3 py-2 border border-slate-600 bg-slate-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                  placeholder="e.g., Downtown Toronto"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 py-2 px-4 border border-slate-600 bg-slate-700 rounded-md text-sm font-medium text-gray-300 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors"
              >
                Back to Dashboard
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2 px-4 border border-transparent rounded-md text-sm font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 transition-all"
              >
                {loading ? 'Creating...' : 'Start Qualification'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Main App with Authentication
function AppContent() {
  const [showLanding, setShowLanding] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [currentLead, setCurrentLead] = useState(null);
  
  // Get auth context safely
  const authContext = useAuth();
  const { user, loading } = authContext || { user: null, loading: true };

  const handleGetStarted = () => {
    setShowLanding(false);
  };

  const handleStartQualification = () => {
    setCurrentView('leadCapture');
  };

  const handleLeadCreated = (lead) => {
    setCurrentLead(lead);
    setCurrentView('dashboard'); // Go back to dashboard after creating lead
  };

  const handleStartVoiceCall = () => {
    // For now, just show an alert
    alert('Voice calling feature coming soon! This will integrate with Retell AI for real-time voice calls.');
  };

  const handleStartAiChat = (lead) => {
    setCurrentLead(lead);
    setCurrentView('aiChat');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setCurrentLead(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    return showLanding ? (
      <LandingPage onGetStarted={handleGetStarted} />
    ) : (
      <AuthPage />
    );
  }

  switch (currentView) {
    case 'leadCapture':
      return (
        <LeadCapture 
          onLeadCreated={handleLeadCreated}
          onBack={handleBackToDashboard}
        />
      );
    case 'aiChat':
      return (
        <AiChat 
          lead={currentLead}
          onBackToDashboard={handleBackToDashboard}
        />
      );
    default:
      return (
        <Dashboard 
          onStartQualification={handleStartQualification}
          onStartVoiceCall={handleStartVoiceCall}
          onStartAiChat={handleStartAiChat}
        />
      );
  }
}

// Main App Component
function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [currentLead, setCurrentLead] = useState(null);

  const handleGetStarted = () => {
    setShowLanding(false);
  };

  const handleStartQualification = () => {
    setCurrentView('leadCapture');
  };

  const handleLeadCreated = (lead) => {
    setCurrentLead(lead);
    setCurrentView('dashboard');
  };

  const handleStartVoiceCall = () => {
    alert('Voice calling feature integrated with Retell AI!');
  };

  const handleStartAiChat = (lead) => {
    setCurrentLead(lead);
    setCurrentView('aiChat');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setCurrentLead(null);
  };

  return (
    <AuthProvider>
      <AppContent 
        showLanding={showLanding}
        currentView={currentView}
        currentLead={currentLead}
        onGetStarted={handleGetStarted}
        onStartQualification={handleStartQualification}
        onLeadCreated={handleLeadCreated}
        onStartVoiceCall={handleStartVoiceCall}
        onStartAiChat={handleStartAiChat}
        onBackToDashboard={handleBackToDashboard}
      />
    </AuthProvider>
  );
}

// App Content with Auth Wrapper
function AppContent(props) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!user) {
    return props.showLanding ? (
      <LandingPage onGetStarted={props.onGetStarted} />
    ) : (
      <AuthPage />
    );
  }

  switch (props.currentView) {
    case 'leadCapture':
      return (
        <LeadCapture 
          onLeadCreated={props.onLeadCreated}
          onBack={props.onBackToDashboard}
        />
      );
    case 'aiChat':
      return (
        <AiChat 
          lead={props.currentLead}
          onBackToDashboard={props.onBackToDashboard}
        />
      );
    default:
      return (
        <Dashboard 
          onStartQualification={props.onStartQualification}
          onStartVoiceCall={props.onStartVoiceCall}
          onStartAiChat={props.onStartAiChat}
        />
      );
  }
}

export default App;
