"use client";

import { useState } from 'react';
import { Outfit } from 'next/font/google';
import { Leaf, MapPin, Globe, Home, Gift, Info, LogOut, User, Heart, X, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useLocalization } from '@/lib/useLocalization';
import { motion, AnimatePresence } from 'framer-motion';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { lang, toggleLanguage, t } = useLocalization();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    // Simulate successful login sequence
    const handleMockLogin = (provider: string) => {
        setIsLoginModalOpen(false);
        setIsLoggedIn(true);
        // In a real app we'd dispatch toast here or redirect
    };

    return (
        <html lang={lang} className="scroll-smooth">
            <body className={`${outfit.variable} font-sans antialiased bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 flex flex-col min-h-screen relative`}>

                {/* Background ambient glowing orbs */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-400/20 blur-[120px] animate-blob"></div>
                    <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-blue-400/20 blur-[120px] animate-blob" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-emerald-400/20 blur-[120px] animate-blob" style={{ animationDelay: '4s' }}></div>
                </div>

                {/* Glass Navbar */}
                <nav className="fixed w-full z-50 transition-all duration-300 top-0 py-4 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex justify-between items-center">
                        <Link href="/" className="flex items-center space-x-2 group">
                            <div className="bg-gradient-to-br from-brand-400 to-brand-600 p-2 rounded-xl text-white shadow-lg group-hover:scale-105 transition-transform">
                                <Leaf className="w-5 h-5" />
                            </div>
                            <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-white">
                                {lang === 'en' ? 'Clean' : ''}<span className="text-brand-500">{t.nav.title}</span>
                            </span>
                        </Link>
                        <div className="flex items-center space-x-4 sm:space-x-6 shrink-0">
                            <button
                                onClick={toggleLanguage}
                                className="flex items-center space-x-1 font-medium text-slate-600 hover:text-brand-500 dark:text-slate-300 transition-colors"
                                title="Toggle Language (English/Tamil)"
                            >
                                <Globe className="w-4 h-4" />
                                <span className="text-sm font-bold">{lang === 'en' ? 'தமிழ்' : 'English'}</span>
                            </button>

                            <Link href="/" className="hidden md:flex items-center space-x-1 font-medium text-slate-600 hover:text-brand-500 dark:text-slate-300 transition-colors">
                                <Home className="w-4 h-4" />
                                <span>{t.nav.home}</span>
                            </Link>
                            <Link href="/heatmap" className="hidden sm:flex items-center space-x-1 font-medium text-slate-600 hover:text-brand-500 dark:text-slate-300 transition-colors">
                                <MapPin className="w-4 h-4" />
                                <span>{t.nav.heatmap}</span>
                            </Link>
                            <Link href="/rewards" className="hidden sm:flex items-center space-x-1 font-bold text-amber-600 hover:text-amber-500 dark:text-amber-400 transition-colors">
                                <Gift className="w-4 h-4" />
                                <span>{t.nav.rewards}</span>
                            </Link>
                            <Link href="/about" className="hidden lg:flex items-center space-x-1 font-medium text-slate-600 hover:text-brand-500 dark:text-slate-300 transition-colors">
                                <Info className="w-4 h-4" />
                                <span>{t.nav.about}</span>
                            </Link>
                            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block mx-1"></div>

                            {isLoggedIn ? (
                                <button
                                    onClick={() => setIsLoggedIn(false)}
                                    className="hidden sm:flex items-center space-x-1 font-bold text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>{t.nav.signout}</span>
                                </button>
                            ) : (
                                <button
                                    onClick={() => setIsLoginModalOpen(true)}
                                    className="hidden sm:flex items-center space-x-1 font-bold text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300 transition-colors"
                                >
                                    <User className="w-4 h-4" />
                                    <span>{t.nav.signin}</span>
                                </button>
                            )}

                            <Link href="/donate" className="hidden lg:flex items-center space-x-1 font-bold text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 transition-colors">
                                <Heart className="w-4 h-4" />
                                <span>{t.nav.donate}</span>
                            </Link>

                            <Link href="/heatmap" className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-brand-500/30 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/40 shrink-0">
                                {t.nav.join}
                            </Link>
                        </div>
                    </div>
                </nav>

                <main className="flex-grow z-10 pt-28">{children}</main>

                {/* Authentication Modal */}
                <AnimatePresence>
                    {isLoginModalOpen && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsLoginModalOpen(false)}
                                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                            />

                            {/* Modal Content */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-400 via-blue-500 to-emerald-400"></div>

                                <button
                                    onClick={() => setIsLoginModalOpen(false)}
                                    className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                <div className="p-8">
                                    <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 text-center">
                                        Welcome to <span className="text-brand-500">CleanMadurai</span>
                                    </h2>
                                    <p className="text-slate-500 dark:text-slate-400 text-center mb-8 text-sm">
                                        Sign in to start earning points for your civic actions.
                                    </p>

                                    {/* OAuth Buttons */}
                                    <div className="space-y-3 mb-6">
                                        <button
                                            onClick={() => handleMockLogin('google')}
                                            className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 py-3 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                                        >
                                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                            </svg>
                                            Continue with Google
                                        </button>

                                        <button
                                            onClick={() => handleMockLogin('apple')}
                                            className="w-full flex items-center justify-center gap-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 border border-transparent py-3 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-sm"
                                        >
                                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.74 3.58-.79 1.58-.04 2.94.48 3.82 1.54-3.23 1.95-2.68 5.48.43 6.64-1.01 2.33-1.85 3.8-2.91 4.78zm-3.08-16.7c-.1.02-.2.03-.3.03-1.63-.08-2.88-.98-3.48-2.61-.06-.17-.11-.34-.14-.52 1.63.15 2.99 1.14 3.63 2.5.08.18.15.39.29.6z" />
                                            </svg>
                                            Continue with Apple
                                        </button>

                                        <button
                                            onClick={() => handleMockLogin('facebook')}
                                            className="w-full flex items-center justify-center gap-3 bg-[#1877F2] text-white border border-transparent py-3 rounded-xl font-bold hover:bg-[#166FE5] transition-colors shadow-sm"
                                        >
                                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                            </svg>
                                            Continue with Facebook
                                        </button>
                                    </div>

                                    {/* Divider */}
                                    <div className="flex items-center gap-4 my-6">
                                        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">or</span>
                                        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
                                    </div>

                                    {/* Email/Password Form */}
                                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleMockLogin('email'); }}>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1 ml-1 uppercase">Email Address</label>
                                            <input
                                                type="email"
                                                placeholder="citizen@madurai.gov"
                                                autoComplete="email"
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all placeholder:text-slate-400"
                                            />
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-center mb-1 ml-1">
                                                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Password</label>
                                                <a href="#" className="text-xs font-bold text-brand-500 hover:text-brand-600">Forgot?</a>
                                            </div>
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                autoComplete="current-password"
                                                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all placeholder:text-slate-400"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-brand-500 hover:bg-brand-600 text-white rounded-xl py-3 font-bold shadow-lg shadow-brand-500/20 active:scale-[0.98] transition-all"
                                        >
                                            Sign In
                                        </button>
                                    </form>

                                    <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6 font-medium">
                                        Don't have an account? <a href="#" className="text-brand-500 hover:text-brand-600 font-bold">Sign up</a>
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                {/* Footer */}
                <footer className="z-10 mt-20 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
                    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center space-x-2">
                            <Leaf className="w-6 h-6 text-brand-500" />
                            <span className="font-bold text-lg text-slate-800 dark:text-white">{t.nav.title}</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm text-center md:text-left">
                            &copy; {new Date().getFullYear()} Official Citizen Platform. Inspired to make a difference.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="/about" className="text-sm text-slate-500 hover:text-brand-500 dark:text-slate-400 transition-colors">
                                About
                            </Link>
                            <Link href="#" className="text-sm text-slate-500 hover:text-brand-500 dark:text-slate-400 transition-colors">
                                Privacy
                            </Link>
                            <Link href="#" className="text-sm text-slate-500 hover:text-brand-500 dark:text-slate-400 transition-colors">
                                Terms
                            </Link>
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    );
}
