'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

interface UserProfile {
  full_name: string;
  role: string;
}

export default function PatientDashboard() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkUserAndFetchProfile() {
      try {
        // 1. Get current authenticated user session
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (authError || !user) {
          router.push('/login');
          return;
        }

        // 2. Fetch profile matrix attributes from the users table
        const { data: profileData, error: profileError } = await supabase
          .from('users')
          .select('full_name, role')
          .eq('id', user.id)
          .single();

        if (profileError || !profileData) {
          console.error('Profile not found:', profileError);
          router.push('/login');
          return;
        }

        // 3. Authorization Check: Ensure they are a patient
        if (profileData.role !== 'patient') {
          router.push('/login');
          return;
        }

        setProfile(profileData);
      } catch (err) {
        console.error('Unexpected dashboard authentication error:', err);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    }

    checkUserAndFetchProfile();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center space-y-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="text-slate-500 font-medium">Loading your medical dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Upper Navigation Banner */}
      <nav className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xl shadow-md shadow-blue-200">
              C
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">CuraSync <span className="text-blue-600 font-medium">Patient</span></span>
          </div>
          <button 
            onClick={handleSignOut}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main Container Layout */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Welcome Block */}
        <div className="mb-10 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl shadow-blue-100">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Welcome back, {profile?.full_name || 'Patient'}!
          </h1>
          <p className="mt-2 max-w-xl text-blue-100/90 text-base md:text-lg">
            Access your active queue tokens, diagnostic reports, digital prescriptions, and virtual telehealth sessions instantly.
          </p>
        </div>

        {/* Action Hub Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          
          {/* Card 1: Appointments Tracking Panel */}
          <div 
            onClick={() => router.push('/patient/appointments')}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">Live Appointments</h3>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              Track active consultations, review calendar schedules, and check your live queue position token numbers.
            </p>
            <div className="mt-4 flex items-center text-sm font-bold text-blue-600 group-hover:text-blue-700">
              Manage Queue →
            </div>
          </div>

          {/* Card 2: Medical History Ledger */}
          <div 
            onClick={() => router.push('/patient/records')}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">Clinical History</h3>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              Browse diagnostic records, download lab files, and review historical prescription layouts parsed directly from clinical data.
            </p>
            <div className="mt-4 flex items-center text-sm font-bold text-emerald-600 group-hover:text-emerald-700">
              View History →
            </div>
          </div>

          {/* Card 3: Virtual Consultations */}
          <div 
            onClick={() => router.push('/patient/appointments')}
            className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">Telehealth Portals</h3>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              Connect instantly with available doctors on remote video calls for scheduled operational triage assessments.
            </p>
            <div className="mt-4 flex items-center text-sm font-bold text-purple-600 group-hover:text-purple-700">
              Join Session →
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}