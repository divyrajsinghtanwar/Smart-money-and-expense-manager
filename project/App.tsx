import React, { useState, useEffect } from 'react';
import { useSupabase } from './hooks/useSupabase';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Budgets } from './components/Budgets';
import { AuthModal } from './components/AuthModal';
import { AIAssistant } from './components/AIAssistant';
import { Sidebar } from './components/Sidebar';
import { Button } from './components/ui/button';
import { LogOut, Bot } from 'lucide-react';

export default function App() {
  // Use singleton Supabase client to avoid multiple GoTrueClient instances
  const supabase = useSupabase();
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (session) {
          setSession(session);
          setUser(session.user);
        }
      } catch (error) {
        console.log('Session check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (event === 'SIGNED_IN') {
          setShowAuthModal(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      setCurrentView('dashboard');
    } catch (error) {
      console.log('Sign out error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl mb-6 text-gray-900">
              Smart Money & Expenses Manager
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Take control of your finances with AI-powered insights, automated expense tracking, 
              and intelligent budget recommendations.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="text-lg mb-3 text-gray-900">Smart Analytics</h3>
                <p className="text-gray-600">Track spending patterns and get detailed insights into your financial habits.</p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-lg mb-3 text-gray-900">AI Assistant</h3>
                <p className="text-gray-600">Get personalized financial advice and budget recommendations powered by AI.</p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="text-lg mb-3 text-gray-900">Budget Management</h3>
                <p className="text-gray-600">Set and track budgets across different categories with real-time monitoring.</p>
              </div>
            </div>

            <Button
              onClick={() => setShowAuthModal(true)}
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 text-lg"
            >
              Get Started Free
            </Button>
          </div>
        </div>

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        user={user}
      />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-gray-900">
                {currentView === 'dashboard' && 'Dashboard'}
                {currentView === 'transactions' && 'Transactions'}
                {currentView === 'budgets' && 'Budgets'}
              </h1>
              <p className="text-gray-600">
                Welcome back, {user.user_metadata?.name || user.email}
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setShowAIAssistant(true)}
                className="flex items-center gap-2"
              >
                <Bot className="w-4 h-4" />
                AI Assistant
              </Button>
              
              <Button
                variant="ghost"
                onClick={handleSignOut}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {currentView === 'dashboard' && (
            <Dashboard session={session} />
          )}
          {currentView === 'transactions' && (
            <Transactions session={session} />
          )}
          {currentView === 'budgets' && (
            <Budgets session={session} />
          )}
        </main>
      </div>

      <AIAssistant
        isOpen={showAIAssistant}
        onClose={() => setShowAIAssistant(false)}
        session={session}
      />
    </div>
  );
}