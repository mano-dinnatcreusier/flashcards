import { useState } from 'react';
import { Flashcard, ReviewGrade } from '../types';
import { ChevronLeft, RotateCcw, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CardReviewProps {
    cards: Flashcard[];
    onReview: (id: string, grade: ReviewGrade) => void;
    onBack: () => void;
}

export const CardReview: React.FC<CardReviewProps> = ({ cards, onReview, onBack }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const dueCards = cards.filter(card => new Date(card.nextReview) <= new Date());
    const currentCard = dueCards[currentIndex];

    const handleGrade = (grade: ReviewGrade) => {
        onReview(currentCard.id, grade);
        setIsFlipped(false);
        if (currentIndex < dueCards.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setCurrentIndex(-1);
        }
    };

    if (dueCards.length === 0 || currentIndex === -1) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-6 w-full max-w-md">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-12 rounded-[3rem] shadow-xl shadow-slate-200 border border-slate-100"
                >
                    <div className="bg-primary/5 p-5 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-8 border border-primary/10">
                        <RotateCcw className="text-primary w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold mb-3 tracking-tight text-foreground">Terminé !</h2>
                    <p className="text-secondary mb-10 leading-relaxed font-medium">
                        Votre session est finie. À la prochaine !
                    </p>
                    <button
                        onClick={onBack}
                        className="w-full btn-primary py-4 font-bold tracking-widest uppercase text-xs"
                    >
                        Retour au Tableau de Bord
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl flex flex-col">
            <header className="flex items-center justify-between mb-12 px-4">
                <button onClick={onBack} className="p-3 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-sm transition-all">
                    <ChevronLeft className="w-6 h-6 text-foreground" />
                </button>
                <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-1">
                        <BrainCircuit className="w-4 h-4 text-primary" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Révision</span>
                    </div>
                    <div className="text-sm font-bold bg-primary/5 text-primary px-4 py-1.5 rounded-full border border-primary/10 tracking-widest">
                        {currentIndex + 1} / {dueCards.length}
                    </div>
                </div>
                <div className="w-12 h-12" />
            </header>

            <div
                className="card-flip-container cursor-pointer"
                onClick={() => setIsFlipped(!isFlipped)}
            >
                <div className={`card-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
                    <div className="card-front bg-white p-12 border border-slate-200">
                        <p className="text-foreground leading-snug">{currentCard.front}</p>
                    </div>
                    <div className="card-back p-12 shadow-xl shadow-primary/20">
                        <p className="text-white leading-snug">{currentCard.back}</p>
                    </div>
                </div>
            </div>

            <div className="mt-12 h-32 flex flex-col items-center justify-center px-4">
                <AnimatePresence mode="wait">
                    {isFlipped ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
                        >
                            {[
                                { label: 'Encore', grade: 1, color: 'bg-rose-500' },
                                { label: 'Dur', grade: 2, color: 'bg-amber-500' },
                                { label: 'Bien', grade: 3, color: 'bg-blue-600' },
                                { label: 'Facile', grade: 5, color: 'bg-emerald-600' },
                            ].map((btn) => (
                                <button
                                    key={btn.label}
                                    onClick={(e) => { e.stopPropagation(); handleGrade(btn.grade as ReviewGrade); }}
                                    className={`${btn.color} text-white py-5 rounded-2xl font-bold tracking-widest uppercase text-[10px] shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all`}
                                >
                                    {btn.label}
                                </button>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center text-muted font-bold tracking-[0.3em] uppercase text-[10px] flex items-center gap-4"
                        >
                            <div className="w-12 h-px bg-slate-200" />
                            Cliquer pour Révéler
                            <div className="w-12 h-px bg-slate-200" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
