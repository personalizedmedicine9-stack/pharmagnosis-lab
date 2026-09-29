'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import {
  Mail, Lock, GraduationCap, AlertCircle, CheckCircle2,
  BookOpen, FlaskConical, Microscope, ArrowRight, Shield,
  Users, ExternalLink,
} from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, name: string) => void;
}

const DEPT_LINK = 'https://www.taibahu.edu.sa/en/college-of-pharmacy-in-al-madinah-al-munawwarah/department-of-pharmacognosy-and-pharmaceutical-chemistry/faculty-members';

const staffMembers = [
  { name: 'Mahmoud A.H Mostafa', role: 'Course Instructor' },
  { name: 'Rwaida A. Al Haidari', role: 'Course Instructor' },
  { name: 'Shaymaa Makram', role: 'Course Instructor' },
  { name: 'Ahmed Assery', role: 'Course Instructor' },
];

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = useCallback((em: string): boolean => {
    const trimmed = em.trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Please enter your full name');
      return;
    }

    if (!trimmedEmail) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onLogin(trimmedEmail, trimmedName);
    }, 600);
  }, [email, name, validateEmail, onLogin]);

  const isValidEmail = validateEmail(email.trim().toLowerCase());
  const showEmailHint = email.includes('@') && !isValidEmail && email.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-emerald-950 flex flex-col items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-400/5 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-300/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo and title */}
        <div className="text-center mb-6">
          <div className="w-32 h-32 md:w-44 md:h-44 rounded-3xl bg-white/15 backdrop-blur-md flex items-center justify-center overflow-hidden mx-auto mb-5 shadow-2xl border border-white/20 ring-2 ring-white/10">
            <Image src="/logo.png" alt="PharmaGnosis Lab" width={176} height={176} className="w-full h-full object-contain p-1" priority />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight drop-shadow-lg">
            PharmaGnosis Lab
          </h1>
          <p className="text-xl md:text-2xl font-extrabold text-amber-300 drop-shadow">
            Natural &amp; Herbal Products
          </p>
          <div className="inline-flex items-center gap-2 mt-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
            <GraduationCap className="h-5 w-5 text-emerald-300" />
            <span className="text-white font-extrabold text-base">PPC 313</span>
          </div>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-2xl bg-white backdrop-blur-xl">
          <CardHeader className="text-center pb-2 pt-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-600/30">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-xl font-bold text-gray-900">
              Access Course Materials
            </CardTitle>
            <CardDescription className="text-sm text-gray-500">
              Enter your name and email address to access the learning materials
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-emerald-600" />
                  Full Name
                </label>
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setError(''); }}
                    className="pl-4 h-12 border-2 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-base font-medium rounded-lg"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-emerald-600" />
                  Email Address
                </label>
                <div className="relative">
                  <Input
                    type="email"
                    placeholder="demo@example.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className={`pl-4 pr-10 h-12 text-base font-medium rounded-lg border-2 transition-colors ${
                      showEmailHint
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                        : isValidEmail
                        ? 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/20'
                        : 'border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20'
                    }`}
                    disabled={isSubmitting}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {isValidEmail ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : showEmailHint ? (
                      <AlertCircle className="h-5 w-5 text-red-400" />
                    ) : null}
                  </div>
                </div>
                {showEmailHint && (
                  <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Please enter a valid email format
                  </p>
                )}
                {isValidEmail && (
                  <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Valid email format
                  </p>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-lg bg-red-50 border-2 border-red-200 p-3 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition-all duration-200 shadow-lg shadow-emerald-600/30 hover:shadow-emerald-700/40 rounded-lg"
                disabled={isSubmitting || !isValidEmail || !name.trim()}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Sign In
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                )}
              </Button>
            </form>

            {/* Info Section */}
            <div className="mt-5 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center mb-3 font-medium">
                This entry form is not linked to the university sign-in system.
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-2.5 rounded-xl bg-emerald-50">
                  <BookOpen className="h-5 w-5 text-emerald-600 mx-auto mb-1" />
                  <p className="text-[10px] text-gray-600 font-bold">14 Topics</p>
                </div>
                <div className="text-center p-2.5 rounded-xl bg-amber-50">
                  <FlaskConical className="h-5 w-5 text-amber-600 mx-auto mb-1" />
                  <p className="text-[10px] text-gray-600 font-bold">Virtual Labs</p>
                </div>
                <div className="text-center p-2.5 rounded-xl bg-violet-50">
                  <Microscope className="h-5 w-5 text-violet-600 mx-auto mb-1" />
                  <p className="text-[10px] text-gray-600 font-bold">Quizzes</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Staff Section */}
        <div className="mt-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Users className="h-4 w-4 text-emerald-300" />
            <h3 className="text-sm font-bold text-white">Academic Staff</h3>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {staffMembers.map((member) => (
              <div key={member.name} className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/10">
                <div className="w-7 h-7 rounded-full bg-emerald-500/30 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="h-3.5 w-3.5 text-emerald-200" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate leading-tight">{member.name}</p>
                  <p className="text-[10px] text-emerald-200/70">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href={DEPT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-200 hover:text-white transition-colors py-2 rounded-lg bg-white/5 hover:bg-white/10"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Department of Pharmacognosy — Faculty Members
          </a>
        </div>

        {/* Footer */}
        <div className="mt-5 text-center">
          <p className="text-xs text-emerald-200/60 font-medium">
            College of Pharmacy — Taibah University
          </p>
        </div>
      </div>
    </div>
  );
}
