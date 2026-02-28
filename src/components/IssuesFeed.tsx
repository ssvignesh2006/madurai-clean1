"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp, MessageSquare, MapPin, Clock, CheckCircle2, AlertCircle, RotateCcw, Leaf, Send } from 'lucide-react';
import { useLocalization } from '@/lib/useLocalization';

// Mock data to simulate API fetching
const MOCK_ISSUES = [
    {
        id: '1',
        title: 'Overflowing Bin near Market',
        category: 'Garbage Dump',
        location: { lat: 9.9252, lng: 78.1198 },
        status: 'REPORTED',
        upvotes: 42,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        author: 'Karthik S.',
        imageUrl: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isSpotFix: false,
        ward: 'Central Market',
        comments: [
            { id: 'c1', author: 'Meenakshi', text: 'This smell is unbearable! Needs immediate attention.', createdAt: new Date(Date.now() - 1000 * 60 * 30) }
        ]
    },
    {
        id: '2',
        title: 'Deep Pothole on Main Road',
        category: 'Pothole',
        location: { lat: 9.9310, lng: 78.1250 },
        status: 'IN_PROGRESS',
        upvotes: 128,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        author: 'Priya R.',
        imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isSpotFix: false,
        ward: 'Anna Nagar',
        comments: []
    },
    {
        id: '3',
        title: 'Cleared Bus Stop Corner',
        category: 'Garbage Dump',
        location: { lat: 9.9150, lng: 78.1100 },
        status: 'RESOLVED',
        upvotes: 85,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
        author: 'Arun K.',
        imageUrl: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        isSpotFix: true, // A citizen cleaned it!
        ward: 'K.K. Nagar',
        comments: [
            { id: 'c2', author: 'Ramesh', text: 'Great initiative Arun! The neighborhood looks so much better.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1) }
        ]
    }
];

export default function IssuesFeed() {
    const { t, lang } = useLocalization();
    const [issues, setIssues] = useState<typeof MOCK_ISSUES>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [upvotedIssues, setUpvotedIssues] = useState<Set<string>>(new Set());

    // State for comments feature
    const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
    const [newComments, setNewComments] = useState<Record<string, string>>({});

    // Simulate network request
    useEffect(() => {
        const timer = setTimeout(() => {
            setIssues(MOCK_ISSUES);
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleUpvote = (id: string) => {
        const hasVoted = upvotedIssues.has(id);

        if (hasVoted) {
            // Remove vote (unlike)
            const nextUpvoted = new Set(upvotedIssues);
            nextUpvoted.delete(id);
            setUpvotedIssues(nextUpvoted);

            setIssues(current =>
                current.map(issue =>
                    issue.id === id ? { ...issue, upvotes: Math.max(0, issue.upvotes - 1) } : issue
                )
            );
        } else {
            // Add vote
            const nextUpvoted = new Set(upvotedIssues);
            nextUpvoted.add(id);
            setUpvotedIssues(nextUpvoted);

            setIssues(current =>
                current.map(issue =>
                    issue.id === id ? { ...issue, upvotes: issue.upvotes + 1 } : issue
                )
            );
        }
    };

    const toggleComments = (id: string) => {
        const next = new Set(expandedComments);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setExpandedComments(next);
    };

    const handleCommentChange = (id: string, text: string) => {
        setNewComments(prev => ({ ...prev, [id]: text }));
    };

    const submitComment = (id: string) => {
        const text = newComments[id];
        if (!text || text.trim() === '') return;

        setIssues(current =>
            current.map(issue =>
                issue.id === id ? {
                    ...issue,
                    comments: [...issue.comments, {
                        id: Date.now().toString(),
                        author: 'Active Citizen',
                        text: text.trim(),
                        createdAt: new Date()
                    }]
                } : issue
            )
        );

        // Clear input after submitting
        setNewComments(prev => ({ ...prev, [id]: '' }));
    };

    const text = {
        en: {
            title: "Community Reports",
            subtitle: "Upvote existing issues to bump their priority.",
            statusReported: "Reported",
            statusProgress: "In Progress",
            statusResolved: "Resolved",
            spotFix: "Citizen Spot Fix!",
            upvoteBtn: "Upvote",
            reopenBtn: "Re-Open",
            commentBtn: "Comment",
            writeComment: "Write a public comment...",
            postBtn: "Post",
            noComments: "No comments yet. Be the first to discuss this!"
        },
        ta: {
            title: "சமூக புகார்கள்",
            subtitle: "முக்கியத்துவத்தை அதிகரிக்க வாக்களிக்கவும்.",
            statusReported: "பதிவாகியுள்ளது",
            statusProgress: "நடவடிக்கையில்",
            statusResolved: "சரியானது",
            spotFix: "குடிமக்கள் சீரமைப்பு!",
            upvoteBtn: "வாக்களி",
            reopenBtn: "மீண்டும் திற",
            commentBtn: "கருத்து",
            writeComment: "ஒரு பொது கருத்தை எழுதவும்...",
            postBtn: "பதிவிடு",
            noComments: "இன்னும் கருத்துகள் இல்லை. முதலில் எழுதவும்!"
        }
    }[lang];

    // Skeleton Loader Component
    const SkeletonCard = () => (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 w-full animate-pulse flex flex-col sm:flex-row gap-5">
            <div className="w-full sm:w-32 h-32 bg-slate-200 dark:bg-slate-700 rounded-xl shrink-0"></div>
            <div className="flex-1 space-y-4 py-1">
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                <div className="space-y-2">
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
                </div>
                <div className="flex gap-3 pt-4">
                    <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-20"></div>
                    <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col space-y-6">
            <div className="mb-2 pl-2 border-l-4 border-brand-500">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{text.title}</h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1">{text.subtitle}</p>
            </div>

            <div className="space-y-5">
                {isLoading ? (
                    <>
                        <SkeletonCard />
                        <SkeletonCard />
                        <SkeletonCard />
                    </>
                ) : (
                    issues.map((issue) => (
                        <motion.div
                            key={issue.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow w-full flex flex-col sm:flex-row gap-5 group"
                        >
                            {/* Image Preview (Optional) */}
                            {issue.imageUrl ? (
                                <div className="w-full sm:w-40 h-40 rounded-xl overflow-hidden shrink-0 relative">
                                    <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    {issue.isSpotFix && (
                                        <div className="absolute top-2 right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                                            <Leaf className="w-3 h-3" />
                                            {text.spotFix}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="w-full sm:w-40 h-40 rounded-xl bg-slate-100 dark:bg-slate-700 flex flex-col items-center justify-center shrink-0 text-slate-400">
                                    <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
                                    <span className="text-xs font-medium">No Image</span>
                                </div>
                            )}

                            {/* Content Center */}
                            <div className="flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                                            {issue.title}
                                        </h3>

                                        {/* Status Pill */}
                                        <span className={`text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide flex items-center gap-1.5 shrink-0 ${issue.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' :
                                            issue.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' :
                                                'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400'
                                            }`}>
                                            {issue.status === 'RESOLVED' && <CheckCircle2 className="w-3.5 h-3.5" />}
                                            {issue.status === 'IN_PROGRESS' && <RotateCcw className="w-3.5 h-3.5 animate-spin-slow" />}
                                            {issue.status === 'REPORTED' && <AlertCircle className="w-3.5 h-3.5" />}
                                            {issue.status === 'RESOLVED' ? text.statusResolved : issue.status === 'IN_PROGRESS' ? text.statusProgress : text.statusReported}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap items-center text-sm text-slate-500 dark:text-slate-400 gap-x-4 gap-y-2 mb-3">
                                        <span className="flex items-center gap-1.5">
                                            <MapPin className="w-4 h-4" />
                                            {issue.ward}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock className="w-4 h-4" />
                                            {formatDistanceToNow(issue.createdAt, { addSuffix: true })}
                                        </span>
                                        <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                                            By {issue.author}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions Bottom */}
                                <div className="flex flex-col mt-4 sm:mt-0">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => handleUpvote(issue.id)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors border border-transparent group/btn ${upvotedIssues.has(issue.id)
                                                    ? 'bg-brand-50 text-brand-600 border-brand-200 dark:bg-brand-900/30 dark:text-brand-400 dark:border-brand-800'
                                                    : 'bg-slate-100 hover:bg-brand-50 text-slate-700 hover:text-brand-600 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 dark:hover:text-brand-400 hover:border-brand-200 dark:hover:border-slate-500'
                                                }`}
                                        >
                                            <ThumbsUp className={`w-4 h-4 group-hover/btn:-translate-y-0.5 transition-transform ${upvotedIssues.has(issue.id) ? 'fill-current' : ''}`} />
                                            <span>{issue.upvotes}</span>
                                        </button>

                                        {/* New interactive comment button */}
                                        <button
                                            onClick={() => toggleComments(issue.id)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors border border-transparent group/btn ${expandedComments.has(issue.id)
                                                    ? 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800'
                                                    : 'bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-slate-500'
                                                }`}
                                        >
                                            <MessageSquare className={`w-4 h-4 group-hover/btn:-translate-y-0.5 transition-transform ${expandedComments.has(issue.id) ? 'fill-current' : ''}`} />
                                            <span className="hidden sm:inline">{text.commentBtn}</span>
                                            {/* Badge showing comment count */}
                                            {issue.comments.length > 0 && (
                                                <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold transition-all ${expandedComments.has(issue.id)
                                                        ? 'bg-blue-200 text-blue-800 dark:bg-blue-800/60 dark:text-blue-200'
                                                        : 'bg-slate-200 text-slate-700 dark:bg-slate-600 dark:text-slate-300'
                                                    }`}>
                                                    {issue.comments.length}
                                                </span>
                                            )}
                                        </button>

                                        {/* Re-Open transparent workflow logic */}
                                        {issue.status === 'RESOLVED' && (
                                            <button className="ml-auto text-sm font-semibold text-red-500 hover:text-red-700 underline decoration-red-500/30 hover:decoration-red-500 transition-all">
                                                {text.reopenBtn}
                                            </button>
                                        )}
                                    </div>

                                    {/* Expandable Public Comments Section */}
                                    <AnimatePresence>
                                        {expandedComments.has(issue.id) && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">

                                                    {/* Existing Comments list */}
                                                    <div className="space-y-3 mb-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                                        {issue.comments.length === 0 ? (
                                                            <p className="text-sm text-slate-500 dark:text-slate-400 italic text-center py-2">{text.noComments}</p>
                                                        ) : (
                                                            issue.comments.map(comment => (
                                                                <div key={comment.id} className="bg-slate-50 dark:bg-slate-700/50 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
                                                                    <div className="flex justify-between items-start mb-1">
                                                                        <span className="text-sm font-bold text-slate-800 dark:text-white">{comment.author}</span>
                                                                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{formatDistanceToNow(comment.createdAt, { addSuffix: true })}</span>
                                                                    </div>
                                                                    <p className="text-sm text-slate-600 dark:text-slate-300">{comment.text}</p>
                                                                </div>
                                                            ))
                                                        )}
                                                    </div>

                                                    {/* Add New Public Comment */}
                                                    <div className="flex gap-2 relative">
                                                        <input
                                                            type="text"
                                                            placeholder={text.writeComment}
                                                            value={newComments[issue.id] || ''}
                                                            onChange={(e) => handleCommentChange(issue.id, e.target.value)}
                                                            onKeyDown={(e) => e.key === 'Enter' && submitComment(issue.id)}
                                                            className="flex-1 bg-slate-100 border border-transparent dark:bg-slate-900/50 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white dark:focus:bg-slate-800 transition-all placeholder:text-slate-400"
                                                        />
                                                        <button
                                                            title={text.postBtn}
                                                            onClick={() => submitComment(issue.id)}
                                                            disabled={!newComments[issue.id]?.trim()}
                                                            className="bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 flex items-center justify-center shrink-0 active:scale-95"
                                                        >
                                                            <Send className="w-4 h-4" />
                                                        </button>
                                                    </div>

                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}
