"use client";

import { motion } from 'framer-motion';
import { Camera, Map, Trophy, ArrowRight, Star } from 'lucide-react';
import ReportIssueForm from '@/components/ReportIssueForm';
import WasteSortingGuide from '@/components/WasteSortingGuide';
import { useLocalization } from '@/lib/useLocalization';

export default function Home() {
    const { t } = useLocalization();

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
    };

    return (
        <div className="w-full flex flex-col items-center overflow-hidden">

            {/* Dynamic Hero Section */}
            <section className="relative w-full max-w-7xl mx-auto min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center pt-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="relative z-10 max-w-4xl flex flex-col items-center space-y-8"
                >
                    <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300 px-4 py-2 rounded-full font-medium text-sm border border-brand-200 dark:border-brand-800 shadow-sm">
                        <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-pulse"></span>
                        <span>{t.hero.tag}</span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                        {t.hero.titleP1} <span className="text-gradient">{t.hero.city}</span> <br className="hidden md:block" /> {t.hero.titleP2}
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                        {t.hero.desc}
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a href="#report" className="flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-brand-500/25 transition-all hover:scale-105 active:scale-95">
                            <span>{t.hero.btnReport}</span>
                            <Camera className="w-5 h-5" />
                        </a>
                        <a href="/heatmap" className="flex items-center justify-center space-x-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-2xl font-bold text-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                            <span>{t.hero.btnHeatmap}</span>
                            <Map className="w-5 h-5" />
                        </a>
                    </motion.div>
                </motion.div>
            </section>

            {/* Main Content Area */}
            <section className="w-full relative bg-slate-100/50 dark:bg-slate-800/20 border-t border-slate-200/50 dark:border-slate-800 backdrop-blur-3xl py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

                        {/* Left Column: Form */}
                        <div id="report" className="lg:col-span-7 scroll-m-32">
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.7 }}
                            >
                                <div className="mb-8 pl-2 border-l-4 border-brand-500">
                                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{t.form.title}</h2>
                                    <p className="text-slate-500 dark:text-slate-400 mt-1">{t.form.subtitle}</p>
                                </div>
                                <ReportIssueForm />
                            </motion.div>
                        </div>

                        {/* Right Column: Gamification & Stats */}
                        <div className="lg:col-span-5 flex flex-col space-y-8">

                            {/* Leaderboard Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="glass-card rounded-3xl p-6 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl group-hover:bg-yellow-400/20 transition-colors"></div>
                                <div className="flex items-center space-x-3 mb-6 relative z-10">
                                    <div className="p-3 bg-yellow-100 dark:bg-yellow-900/40 rounded-xl text-yellow-600 dark:text-yellow-400">
                                        <Trophy className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.leaderboard.title}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{t.leaderboard.subtitle}</p>
                                    </div>
                                </div>

                                <div className="space-y-4 relative z-10">
                                    {[
                                        { name: 'Karthik S.', ward: 'Anna Nagar', points: 2450, rank: 1 },
                                        { name: 'Priya R.', ward: 'K.K. Nagar', points: 2100, rank: 2 },
                                        { name: 'Arun K.', ward: 'HMS Colony', points: 1850, rank: 3 },
                                    ].map((user) => (
                                        <div key={user.rank} className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                                            <div className="flex items-center space-x-4">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${user.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                                                    user.rank === 2 ? 'bg-slate-200 text-slate-700' : 'bg-orange-100 text-orange-800'
                                                    }`}>
                                                    {user.rank}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-semibold text-slate-700 dark:text-slate-200 leading-tight">{user.name}</span>
                                                    <span className="text-xs text-slate-500">{user.ward}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1 text-brand-600 dark:text-brand-400 font-bold">
                                                <Star className="w-4 h-4 fill-current" />
                                                <span>{user.points}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button className="w-full mt-6 py-3 rounded-xl text-brand-600 dark:text-brand-400 font-medium hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors flex items-center justify-center space-x-2">
                                    <span>{t.leaderboard.viewAll}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </motion.div>

                            {/* Informational Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.7, delay: 0.4 }}
                                className="bg-brand-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden"
                            >
                                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-white/10 blur-[40px]"></div>
                                <h3 className="text-2xl font-bold mb-4 relative z-10">{t.howItWorks.title}</h3>
                                <ul className="space-y-4 relative z-10 text-brand-50">
                                    <li className="flex gap-3">
                                        <span className="font-black text-brand-200">1</span>
                                        <p><strong>{t.howItWorks.step1Title}</strong> {t.howItWorks.step1Desc}</p>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="font-black text-brand-200">2</span>
                                        <p><strong>{t.howItWorks.step2Title}</strong> {t.howItWorks.step2Desc}</p>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="font-black text-brand-200">3</span>
                                        <p><strong>{t.howItWorks.step3Title}</strong> {t.howItWorks.step3Desc}</p>
                                    </li>
                                </ul>
                            </motion.div>

                            {/* Gamification Interactive Component */}
                            <motion.div
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.7, delay: 0.6 }}
                            >
                                <WasteSortingGuide />
                            </motion.div>

                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
