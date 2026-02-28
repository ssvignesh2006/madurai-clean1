"use client";

import { motion } from "framer-motion";
import { Gift, Coffee, ShoppingBag, Ticket, Bus, ArrowRight, ShieldCheck, Share2, Copy, Check } from "lucide-react";
import { useState } from "react";

const REWARDS = [
    {
        id: 1,
        title: "Free Filter Coffee",
        cost: 50,
        icon: Coffee,
        partner: "Murugan Idli Shop",
        desc: "Redeem for a classic cup of Madurai filter coffee.",
        color: "from-amber-400 to-amber-600"
    },
    {
        id: 2,
        title: "₹50 Grocery Discount",
        cost: 200,
        icon: ShoppingBag,
        partner: "Reliance Fresh",
        desc: "Get ₹50 off your next grocery purchase over ₹200.",
        color: "from-emerald-400 to-emerald-600"
    },
    {
        id: 3,
        title: "1-Day Free Bus Pass",
        cost: 300,
        icon: Bus,
        partner: "Madurai City Transport",
        desc: "Unlimited free travel on city buses for one day.",
        color: "from-blue-400 to-blue-600"
    },
    {
        id: 4,
        title: "Movie Ticket Voucher",
        cost: 500,
        icon: Ticket,
        partner: "Vetri Cinemas",
        desc: "One free standard ticket for any weekday show.",
        color: "from-purple-400 to-purple-600"
    }
];

export default function RewardsPage() {
    const userPoints = 320; // Mock current points
    const [isCopied, setIsCopied] = useState(false);

    const handleCopyReferral = () => {
        setIsCopied(true);
        // Simulate copying to clipboard
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header Section */}
                <div className="text-center space-y-4 pt-10">
                    <div className="inline-flex items-center space-x-2 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300 px-4 py-2 rounded-full font-medium text-sm border border-amber-200 dark:border-amber-800 shadow-sm mb-4">
                        <Gift className="w-4 h-4" />
                        <span>Civic Gamification</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Rewards <span className="text-amber-500">& Coupons</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400">
                        Turn your civic actions into real-world value. Spend your earned Green Points on exclusive discounts and gifts from local partners.
                    </p>
                </div>

                {/* Dashboard Strip */}
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>

                    <div className="flex items-center gap-6 relative z-10">
                        <div className="bg-amber-100 dark:bg-amber-900/50 p-4 rounded-2xl text-amber-500">
                            <ShieldCheck className="w-10 h-10" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Your Balance</p>
                            <h2 className="text-4xl font-black text-slate-900 dark:text-white">{userPoints} <span className="text-xl text-amber-500">Points</span></h2>
                        </div>
                    </div>

                    <div className="relative z-10 w-full md:w-auto">
                        <button className="w-full md:w-auto bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg">
                            <span>View Activity History</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Rewards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {REWARDS.map((reward, index) => {
                        const isAffordable = userPoints >= reward.cost;
                        const Icon = reward.icon;

                        return (
                            <motion.div
                                key={reward.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={`bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-lg border relative overflow-hidden flex flex-col h-full ${isAffordable
                                    ? 'border-amber-200 dark:border-amber-900/50 hover:shadow-xl hover:-translate-y-1 transition-all'
                                    : 'border-slate-100 dark:border-slate-700 opacity-75'
                                    }`}
                            >
                                <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${reward.color}`}></div>

                                <div className="flex justify-between items-start mb-6 pt-2">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${reward.color} text-white shadow-md`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-lg">
                                        <span className="font-extrabold text-slate-700 dark:text-slate-300">{reward.cost} pts</span>
                                    </div>
                                </div>

                                <div className="mb-4 flex-grow">
                                    <p className="text-xs font-bold text-brand-500 uppercase tracking-widest mb-1">{reward.partner}</p>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">{reward.title}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{reward.desc}</p>
                                </div>

                                <button
                                    disabled={!isAffordable}
                                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${isAffordable
                                        ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/20 focus:ring-amber-500'
                                        : 'bg-slate-100 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                                        }`}
                                >
                                    {isAffordable ? 'Redeem Coupon' : `Need ${reward.cost - userPoints} more pts`}
                                </button>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Referral Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 bg-gradient-to-r from-brand-500 to-blue-600 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[150%] bg-white/10 blur-[80px] rounded-full transform rotate-12 pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-white space-y-4 max-w-xl text-center md:text-left">
                            <div className="inline-flex items-center gap-2 bg-white/20 p-3 rounded-2xl shadow-inner backdrop-blur-sm mx-auto md:mx-0">
                                <Share2 className="w-8 h-8 text-brand-100" />
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-black tracking-tight drop-shadow-sm">
                                Invite Friends, Earn More
                            </h2>
                            <p className="text-brand-50 text-lg leading-relaxed mix-blend-overlay">
                                Get <span className="font-bold text-white bg-white/20 px-2 py-0.5 rounded-md">+50 Green Points</span> for every friend who signs up and reports their first verified issue. Build your community squad!
                            </p>
                        </div>

                        <div className="w-full md:w-auto bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 flex flex-col gap-4">
                            <p className="text-brand-100 text-sm font-bold uppercase tracking-widest text-center md:text-left">Your Unique Link</p>
                            <div className="flex items-center gap-2 bg-slate-900/40 p-2 rounded-xl border border-white/10 shadow-inner">
                                <input
                                    readOnly
                                    value="cleanmadurai.in/ref/user123"
                                    className="bg-transparent text-white w-full sm:w-64 px-2 outline-none font-mono text-sm"
                                />
                                <button
                                    onClick={handleCopyReferral}
                                    className={`p-3 rounded-lg transition-all flex items-center justify-center ${isCopied ? 'bg-emerald-500 text-white' : 'bg-white text-brand-600 hover:bg-brand-50'}`}
                                >
                                    {isCopied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                </button>
                            </div>
                            <p className="text-xs text-brand-200 text-center">Share link to instantly invite</p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
