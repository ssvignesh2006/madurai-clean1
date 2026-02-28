"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, AlertTriangle, Leaf, CheckCircle2, RotateCcw } from 'lucide-react';
import { useLocalization } from '@/lib/useLocalization';

type BinType = 'WET' | 'DRY' | 'HAZARDOUS';

interface WasteItem {
    id: string;
    nameEn: string;
    nameTa: string;
    correctBin: BinType;
    icon: string;
}

const ITEMS: WasteItem[] = [
    { id: '1', nameEn: 'Banana Peel', nameTa: 'வாழைப்பழத் தோல்', correctBin: 'WET', icon: '🍌' },
    { id: '2', nameEn: 'Plastic Bottle', nameTa: 'பிளாஸ்டிக் பாட்டில்', correctBin: 'DRY', icon: '🥤' },
    { id: '3', nameEn: 'Old Battery', nameTa: 'பழைய பேட்டரி', correctBin: 'HAZARDOUS', icon: '🔋' },
    { id: '4', nameEn: 'Cardboard Box', nameTa: 'அட்டை பெட்டி', correctBin: 'DRY', icon: '📦' },
    { id: '5', nameEn: 'Vegetable Scraps', nameTa: 'காய்கறி கழிவுகள்', correctBin: 'WET', icon: '🥕' },
    { id: '6', nameEn: 'Broken Glass', nameTa: 'உடைந்த கண்ணாடி', correctBin: 'HAZARDOUS', icon: '🥛' },
];

export default function WasteSortingGuide() {
    const { lang } = useLocalization();
    const [currentItemIndex, setCurrentItemIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [feedback, setFeedback] = useState<'success' | 'error' | null>(null);

    const t = {
        en: {
            title: "Waste Sorting Challenge",
            subtitle: "Test your segregation skills!",
            wet: "Wet Waste",
            dry: "Dry Waste",
            haz: "Hazardous",
            score: "Score",
            win: "Great Job! You know your waste!",
            playAgain: "Play Again",
            correct: "+10 Points!",
            wrong: "Oops! Try again."
        },
        ta: {
            title: "குப்பை பிரிக்கும் சவால்",
            subtitle: "உங்கள் திறனை சோதிக்கவும்!",
            wet: "மக்கும் குப்பை",
            dry: "மக்காத குப்பை",
            haz: "ஆபத்தான கழிவு",
            score: "மதிப்பெண்",
            win: "சிறப்பு! உங்களுக்கு நன்றாக தெரிகிறது!",
            playAgain: "மீண்டும் விளையாடு",
            correct: "+10 புள்ளிகள்!",
            wrong: "தவறு! மீண்டும் முயற்சிக்கவும்."
        }
    }[lang];

    const handleSort = (selectedBin: BinType) => {
        if (showResult || feedback) return;

        const currentItem = ITEMS[currentItemIndex];
        if (selectedBin === currentItem.correctBin) {
            setFeedback('success');
            setScore(s => s + 10);
        } else {
            setFeedback('error');
        }

        setTimeout(() => {
            setFeedback(null);
            if (currentItemIndex < ITEMS.length - 1) {
                setCurrentItemIndex(i => i + 1);
            } else {
                setShowResult(true);
            }
        }, 1000);
    };

    const resetGame = () => {
        setCurrentItemIndex(0);
        setScore(0);
        setShowResult(false);
        setFeedback(null);
    };

    const currentItem = ITEMS[currentItemIndex];

    return (
        <div className="w-full glass-card rounded-3xl p-6 md:p-8 shadow-xl border border-white/40 dark:border-slate-700/50">
            <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-4">
                <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Leaf className="text-emerald-500 w-5 h-5" />
                        {t.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t.subtitle}</p>
                </div>
                <div className="bg-brand-50 dark:bg-brand-900/30 px-4 py-2 rounded-xl border border-brand-200 dark:border-brand-800">
                    <span className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                        {t.score}: {score}
                    </span>
                </div>
            </div>

            <div className="min-h-[250px] relative flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                    {!showResult ? (
                        <motion.div
                            key={currentItem.id}
                            initial={{ scale: 0.8, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: -20 }}
                            className="flex flex-col items-center justify-center mb-8"
                        >
                            <div className={`text-7xl mb-4 transition-all duration-300 ${feedback === 'success' ? 'scale-125 text-emerald-500' : feedback === 'error' ? 'scale-90 text-red-500 opacity-50' : ''}`}>
                                {currentItem.icon}
                            </div>
                            <h4 className="text-2xl font-bold text-slate-800 dark:text-white">
                                {lang === 'en' ? currentItem.nameEn : currentItem.nameTa}
                            </h4>

                            {/* Feedback Overlay */}
                            <div className="h-8 mt-2">
                                {feedback === 'success' && <span className="text-emerald-500 font-bold animate-bounce block">{t.correct}</span>}
                                {feedback === 'error' && <span className="text-red-500 font-bold">{t.wrong}</span>}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex flex-col items-center text-center space-y-4"
                        >
                            <div className="w-20 h-20 bg-yellow-100 text-yellow-500 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mb-2">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{t.win}</h3>
                            <p className="text-slate-500 dark:text-slate-400 pb-4">Final Score: {score} / {ITEMS.length * 10}</p>
                            <button
                                onClick={resetGame}
                                className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-brand-500/30"
                            >
                                <RotateCcw className="w-4 h-4" />
                                <span>{t.playAgain}</span>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Bins */}
                {!showResult && (
                    <div className="grid grid-cols-3 gap-3 w-full mt-auto">
                        <button
                            onClick={() => handleSort('WET')}
                            disabled={!!feedback}
                            className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800/50 dark:hover:bg-emerald-800/40 transition-colors disabled:opacity-50"
                        >
                            <Trash2 className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 text-center">{t.wet}</span>
                        </button>

                        <button
                            onClick={() => handleSort('DRY')}
                            disabled={!!feedback}
                            className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-800/50 dark:hover:bg-blue-800/40 transition-colors disabled:opacity-50"
                        >
                            <Trash2 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
                            <span className="text-xs sm:text-sm font-bold text-blue-700 dark:text-blue-300 text-center">{t.dry}</span>
                        </button>

                        <button
                            onClick={() => handleSort('HAZARDOUS')}
                            disabled={!!feedback}
                            className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-2xl bg-red-50 hover:bg-red-100 border border-red-200 dark:bg-red-900/20 dark:border-red-800/50 dark:hover:bg-red-800/40 transition-colors disabled:opacity-50"
                        >
                            <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 dark:text-red-400" />
                            <span className="text-xs sm:text-sm font-bold text-red-700 dark:text-red-300 text-center">{t.haz}</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
