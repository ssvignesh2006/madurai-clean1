import { Heart, Landmark, CheckCircle2 } from 'lucide-react';

export default function DonatePage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-12 pt-10 pb-20">

                {/* Header Section */}
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center justify-center p-4 bg-rose-100 dark:bg-rose-900/50 rounded-3xl mb-2 text-rose-500">
                        <Heart className="w-12 h-12" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Support <span className="text-rose-500">CleanMadurai</span>
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto">
                        Your contributions help fund citizen-led spot fixes, provide protective gear for community workers, and stock our Rewards Store.
                    </p>
                </div>

                {/* Donation Form */}
                <div className="bg-white dark:bg-slate-800 p-8 sm:p-12 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-400 to-rose-600"></div>

                    <div className="space-y-8 relative z-10">

                        {/* Amount Selection */}
                        <div className="space-y-4">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Select Amount</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {['₹100', '₹500', '₹1000', 'Custom'].map((amt, i) => (
                                    <button key={amt} className={`py-3 rounded-xl font-bold border-2 transition-all ${i === 1 ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-rose-300'}`}>
                                        {amt}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Where the money goes */}
                        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Landmark className="w-5 h-5 text-rose-500" />
                                Impact Breakdown
                            </h3>
                            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 60% Civic Action Funds (Tools, Paint, Gloves)</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 25% Gamification Rewards Program</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 15% Platform Maintenance & Servers</li>
                            </ul>
                        </div>

                        {/* Submit Action */}
                        <button className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-xl font-black text-lg shadow-xl shadow-slate-900/20 dark:shadow-white/10 hover:scale-[1.02] transition-transform flex justify-center items-center gap-2">
                            Proceed to Payment
                        </button>
                        <p className="text-xs text-center text-slate-500 dark:text-slate-500 font-medium">100% Secure Transaction via Razorpay (Mock)</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
