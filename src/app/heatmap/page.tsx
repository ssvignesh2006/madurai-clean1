"use client";

import dynamic from "next/dynamic";
import IssuesFeed from "@/components/IssuesFeed";

// Dynamically import InteractiveHeatmap to avoid SSR issues with Leaflet
const InteractiveHeatmap = dynamic(
    () => import("../../components/InteractiveHeatmap"),
    { ssr: false, loading: () => <div className="h-[600px] w-full bg-slate-100 dark:bg-slate-800 animate-pulse rounded-3xl flex items-center justify-center text-slate-500">Loading Map Platform...</div> }
);

export default function HeatmapPage() {
    return (
        <div className="w-full flex flex-col items-center overflow-hidden pb-24">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

                {/* Header Section */}
                <div className="text-center space-y-4 max-w-3xl mx-auto pt-10">
                    <div className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-300 px-4 py-2 rounded-full font-medium text-sm border border-brand-200 dark:border-brand-800 shadow-sm mb-4">
                        <span>Geo-Spatial Transparency</span>
                    </div>
                    <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Madurai <span className="text-gradient">Cleanliness</span> Heatmap
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">
                        Real-time visualization of reported issues and recently cleaned areas across our zones. Target red hotspots and earn up to 500 Green Points for Spot Fixes.
                    </p>
                </div>

                {/* Map Container */}
                <div>
                    <InteractiveHeatmap />
                </div>

                {/* Civic Feed Integraton underneath map */}
                <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
                    <IssuesFeed />
                </div>

                {/* Call to Action for Volunteers */}
                <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-3xl shadow-2xl overflow-hidden relative group">
                    <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-white/10 blur-[60px]"></div>

                    <div className="px-6 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between relative z-10">
                        <div className="lg:w-0 lg:flex-1">
                            <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
                                Ready to organize a Drive?
                            </h2>
                            <p className="mt-4 max-w-3xl text-lg text-brand-100 leading-relaxed">
                                Join our community leaders! Target the red hotspots on the map above, organize a community cleanup drive, and earn high-tier badges like "Vaigai Defender".
                            </p>
                        </div>
                        <div className="mt-8 lg:mt-0 lg:ml-8 lg:flex-shrink-0">
                            <button
                                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-brand-700 bg-white hover:bg-brand-50 hover:scale-105 active:scale-95 transition-all shadow-xl"
                            >
                                Schedule Cleanup Drive
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
