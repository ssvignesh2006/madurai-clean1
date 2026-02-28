import { Leaf, Award, Globe, Mail, PhoneCall } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-16 pt-10 pb-20">

                {/* Header Section */}
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center justify-center p-4 bg-brand-100 dark:bg-brand-900/50 rounded-3xl mb-4 text-brand-600 dark:text-brand-300">
                        <Leaf className="w-12 h-12" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        About <span className="text-brand-500">CleanMadurai</span>
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
                        We are a community-driven civic technology platform dedicated to making Madurai the absolute cleanest, most vibrant city in India.
                    </p>
                </div>

                {/* Mission Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700">
                        <Globe className="w-8 h-8 text-blue-500 mb-6" />
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Our Mission</h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            To bridge the gap between engaged citizens and the Madurai Corporation. By leveraging technology, geo-spatial data, and transparency, we aim to resolve civic infrastructure issues faster than ever before.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700">
                        <Award className="w-8 h-8 text-amber-500 mb-6" />
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Gamifying Good</h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            We believe positive behavioral changes should be rewarded. Through our "Clean-Cash" Green Points system, civic reporting is no longer a chore—it unlocks real-world value alongside community pride.
                        </p>
                    </div>
                </div>

                {/* Contact Section */}
                <div className="bg-gradient-to-br from-brand-50 to-blue-50 dark:from-brand-900/20 dark:to-blue-900/20 p-8 md:p-12 rounded-3xl border border-brand-100 dark:border-brand-800 text-center space-y-8 mt-16 relative overflow-hidden">
                    <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[200%] bg-gradient-to-b from-transparent via-white/40 dark:via-white/5 to-transparent flex items-center justify-center transform -rotate-12 pointer-events-none"></div>

                    <div className="relative z-10 space-y-4">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Have a critical query?</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                            Whether you are an NGO looking to partner with us or a citizen needing direct assistance with a complex issue, we are here to help.
                        </p>
                    </div>

                    <div className="relative z-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                        <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-brand-500/30 hover:-translate-y-1">
                            <Mail className="w-5 h-5" />
                            Email Support
                        </button>
                        <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-bold transition-all hover:bg-slate-50 dark:hover:bg-slate-700 hover:-translate-y-1 shadow-sm">
                            <PhoneCall className="w-5 h-5" />
                            Call Helpline
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
