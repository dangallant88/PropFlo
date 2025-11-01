import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase, leadService, messageService, voiceCallService } from './lib/supabase';
import { useAuth } from './contexts/AuthContext';
import "./App.css";

// Landing Page Component (aipropflo.com style)
const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="relative z-50 bg-slate-900/80 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">PF</span>
              </div>
              <span className="text-2xl font-bold text-white">PropFlo AI</span>
            </div>
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full mb-8">
              <span className="text-purple-300 text-sm font-medium">AI-Powered • 24/7 Active • North America</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Qualify. Prioritise. 
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"> Close.</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Real estate lead qualifier for North America. 24/7 at your service with AI-powered voice calling and smart scoring.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-200 hover:scale-105"
              >
                Let AI handle leads
              </button>
              <button className="border border-purple-500/50 hover:border-purple-400 text-purple-300 hover:text-white px-8 py-4 rounded-lg font-medium text-lg transition-colors">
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

      {/* Features Section */}
      <div className="bg-slate-800/50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Transform Your Lead Management</h2>
            <p className="text-xl text-gray-300">Stop chasing cold leads and start closing quality prospects with AI-powered qualification that works around the clock.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-800/80 p-8 rounded-xl border border-purple-500/20">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Never Miss a Lead</h3>
              <p className="text-gray-400">Automated AI lead qualification works around the clock. Capture and qualify prospects even when you're sleeping.</p>
            </div>

            <div className="bg-slate-800/80 p-8 rounded-xl border border-purple-500/20">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Save Valuable Time</h3>
              <p className="text-gray-400">Focus on high-potential clients while the app handles initial screening. Stop wasting hours on unqualified prospects.</p>
            </div>

            <div className="bg-slate-800/80 p-8 rounded-xl border border-purple-500/20">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Increase Conversion Rates</h3>
              <p className="text-gray-400">Reach qualified prospects instantly to close deals faster. Our AI prioritizes leads by buying intent and financial qualification.</p>
            </div>

            <div className="bg-slate-800/80 p-8 rounded-xl border border-purple-500/20">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Work Smarter, Not Harder</h3>
              <p className="text-gray-400">AI integrated with futuristic tech visuals for seamless workflow. Let artificial intelligence handle the heavy lifting.</p>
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
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">PF</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Welcome to PropFlo AI</h2>
            <p className="text-gray-400">AI-Powered Real Estate Lead Management</p>
          </div>

          <Auth
            supabaseClient={supabase}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: '#8b5cf6',
                    brandAccent: '#7c3aed',
                  },
                },
              },
            }}
            theme="dark"
            providers={[]}
          />
        </div>
      </div>
    </div>
  );
};

// Dashboard Component with aipropflo.com styling
const Dashboard = ({ onStartQualification, onStartVoiceCall }) => {
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [voiceCalls, setVoiceCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('leads');
  const { signOut } = useAuth();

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
      const callData = {
        lead_id: leadId,
        phone_number: phoneNumber,
        direction: 'outbound',
        status: 'initiated'
      };
      
      await voiceCallService.create(callData);
      alert('Voice call initiated successfully!');
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error making voice call:', error);
      alert('Failed to initiate voice call');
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
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">PF</span>
                </div>
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-white">PropFlo AI Dashboard</h1>
                <p className="text-sm text-purple-300">AI-Powered Lead Management with Voice Calling</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={onStartVoiceCall}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
              >
                <span>📞</span>
                <span>Voice Call</span>
              </button>
              <button
                onClick={onStartQualification}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
              >
                <span>💬</span>
                <span>New Lead</span>
              </button>
              <button
                onClick={signOut}
                className="border border-purple-500/50 hover:border-purple-400 text-purple-300 hover:text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 mb-8">
          <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
                  <span className="text-gray-300 text-sm font-medium">📊</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Total Leads</p>
                <p className="text-2xl font-semibold text-white">{stats?.total_leads || 0}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                  <span className="text-red-400 text-sm font-medium">🔥</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Hot Leads</p>
                <p className="text-2xl font-semibold text-red-400">{stats?.hot_leads || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <span className="text-orange-400 text-sm font-medium">⚡</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Warm Leads</p>
                <p className="text-2xl font-semibold text-orange-400">{stats?.warm_leads || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <span className="text-blue-400 text-sm font-medium">❄️</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Cold Leads</p>
                <p className="text-2xl font-semibold text-blue-400">{stats?.cold_leads || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                  <span className="text-green-400 text-sm font-medium">📈</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Avg Score</p>
                <p className="text-2xl font-semibold text-green-400">{stats?.average_score || '0.0'}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                  <span className="text-purple-400 text-sm font-medium">📞</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-400">Voice Calls</p>
                <p className="text-2xl font-semibold text-purple-400">{stats?.total_voice_calls || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-teal-500/20 rounded-full flex items-center justify-center">
                  <span className="text-teal-400 text-sm font-medium">✅</span>
                </div>
              </div>
              <div className="ml-4">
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
                          <button
                            onClick={() => makeVoiceCall(lead.id, lead.phone)}
                            className="text-green-400 hover:text-green-300 text-sm font-medium transition-colors"
                          >
                            📞 Call
                          </button>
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

// Lead Capture Form Component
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
      const response = await axios.post(`${API}/leads`, formData);
      onLeadCreated(response.data);
    } catch (error) {
      console.error('Error creating lead:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">🏠</span>
            </div>
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
              Let's Get Started!
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Our AI assistant will help qualify your real estate needs
            </p>
          </div>
          
          <form className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`mt-1 appearance-none relative block w-full px-3 py-2 border ${
                    errors.name ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`mt-1 appearance-none relative block w-full px-3 py-2 border ${
                    errors.email ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Enter your email address"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className={`mt-1 appearance-none relative block w-full px-3 py-2 border ${
                    errors.phone ? 'border-red-300' : 'border-gray-300'
                  } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="property_type" className="block text-sm font-medium text-gray-700">
                  I'm interested in *
                </label>
                <select
                  id="property_type"
                  name="property_type"
                  value={formData.property_type}
                  onChange={(e) => setFormData({...formData, property_type: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="buying">Buying a Property</option>
                  <option value="selling">Selling a Property</option>
                </select>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                  Location (Optional)
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Downtown Toronto"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Back to Dashboard
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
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

// AI Chat Component
const AiChat = ({ lead, onBackToDashboard }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationStarted, setConversationStarted] = useState(false);

  useEffect(() => {
    loadConversationHistory();
  }, []);

  const loadConversationHistory = async () => {
    try {
      const response = await axios.get(`${API}/chat/${lead.id}/messages`);
      setMessages(response.data);
      if (response.data.length === 0 && !conversationStarted) {
        // Start the conversation with AI greeting
        startConversation();
      }
    } catch (error) {
      console.error('Error loading conversation:', error);
    }
  };

  const startConversation = async () => {
    setConversationStarted(true);
    const greeting = `Hi ${lead.name}! I'm Sarah, your real estate assistant. I'm here to help you with your ${lead.property_type} journey. To get started, could you tell me what's motivating you to ${lead.property_type === 'buying' ? 'buy' : 'sell'} a property right now?`;
    
    try {
      await axios.post(`${API}/chat`, {
        lead_id: lead.id,
        message: 'Hello'
      });
      loadConversationHistory();
    } catch (error) {
      console.error('Error starting conversation:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || loading) return;

    const messageText = newMessage;
    setNewMessage('');
    setLoading(true);

    try {
      await axios.post(`${API}/chat`, {
        lead_id: lead.id,
        message: messageText
      });
      await loadConversationHistory();
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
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
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={onBackToDashboard}
              className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
            >
              ← Back
            </button>
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">AI</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Sarah - AI Assistant</p>
                <p className="text-xs text-gray-500">Qualifying: {lead.name}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {lead.score && (
              <div className="text-right">
                <p className="text-xs text-gray-500">Lead Score</p>
                <p className={`text-sm font-bold ${
                  lead.score >= 8 ? 'text-red-600' : 
                  lead.score >= 5 ? 'text-orange-600' : 'text-blue-600'
                }`}>{lead.score}/10</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
              message.sender === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-800 border border-gray-200'
            }`}>
              <p className="text-sm">{message.message}</p>
              <p className={`text-xs mt-1 ${
                message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
              }`}>
                {new Date(message.timestamp).toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 border border-gray-200 rounded-lg px-4 py-2">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 bg-white px-4 py-4">
        <div className="flex space-x-4">
          <div className="flex-1">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows="2"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 resize-none"
              disabled={loading}
            />
          </div>
          <button
            onClick={sendMessage}
            disabled={!newMessage.trim() || loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

// Voice Call Interface Component
const VoiceCallInterface = ({ onBack }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedLead, setSelectedLead] = useState('');
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await axios.get(`${API}/leads`);
      setLeads(response.data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
  };

  const initiateVoiceCall = async () => {
    if (!phoneNumber || !selectedLead) {
      alert('Please select a lead and enter a phone number');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/voice/calls/outbound`, {
        lead_id: selectedLead,
        phone_number: phoneNumber,
        from_number: "+14157774444" // Demo number
      });

      if (response.data.success) {
        alert(`Voice call initiated successfully!\nCall ID: ${response.data.call_id}\nRetell Call ID: ${response.data.retell_call_id}`);
        onBack(); // Go back to dashboard
      }
    } catch (error) {
      console.error('Error initiating voice call:', error);
      alert('Failed to initiate voice call: ' + (error.response?.data?.detail || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      <div className="flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">📞</span>
            </div>
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
              Voice Call Center
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Initiate AI-powered voice calls with Retell integration
            </p>
          </div>
          
          <form className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-lg" onSubmit={(e) => { e.preventDefault(); initiateVoiceCall(); }}>
            <div className="space-y-4">
              <div>
                <label htmlFor="lead" className="block text-sm font-medium text-gray-700">
                  Select Lead *
                </label>
                <select
                  id="lead"
                  name="lead"
                  value={selectedLead}
                  onChange={(e) => setSelectedLead(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                >
                  <option value="">Select a lead to call...</option>
                  {leads.map((lead) => (
                    <option key={lead.id} value={lead.id}>
                      {lead.name} - {lead.phone} ({lead.property_type})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
                  placeholder="+1-555-123-4567"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Enter phone number in international format (e.g., +1-555-123-4567)
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <h4 className="text-sm font-medium text-blue-800 mb-2">📋 Call Process:</h4>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• Sarah AI will call the selected lead</li>
                  <li>• Real estate qualification questions will be asked</li>
                  <li>• Call will be recorded and transcribed</li>
                  <li>• Lead score will be updated automatically</li>
                  <li>• View results in Voice Calls tab</li>
                </ul>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Back to Dashboard
              </button>
              <button
                type="submit"
                disabled={loading || !phoneNumber || !selectedLead}
                className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {loading ? 'Calling...' : '📞 Start Voice Call'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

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
  const { user, loading } = useAuth();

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
    default:
      return (
        <Dashboard 
          onStartQualification={handleStartQualification}
          onStartVoiceCall={handleStartVoiceCall}
        />
      );
  }
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
