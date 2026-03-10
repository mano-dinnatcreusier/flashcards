import { useState } from 'react';
import { useFlashcards } from './hooks/useFlashcards';
import { CardReview } from './components/CardReview';
import { CardCreator } from './components/CardCreator';
import { BookOpen, Plus, Trash2, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

type View = 'dashboard' | 'review' | 'create';

function App() {
    const [view, setView] = useState<View>('dashboard');
    const { cards, addCard, importCards, reviewCard, deleteCard } = useFlashcards();

    const dueCards = cards.filter(card => new Date(card.nextReview) <= new Date());

    if (view === 'review') {
        return (
            <div className="w-full min-h-screen flex items-center justify-center p-4">
                <CardReview cards={cards} onReview={reviewCard} onBack={() => setView('dashboard')} />
            </div>
        );
    }

    if (view === 'create') {
        return (
            <div className="w-full min-h-screen flex items-center justify-center p-4">
                <CardCreator onAdd={addCard} onImport={importCards} onBack={() => setView('dashboard')} />
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen flex items-center justify-center p-6 md:p-12">
            <div className="w-full max-w-4xl glass rounded-[2.5rem] p-8 md:p-12">
                <header className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-6 text-center sm:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-4"
                    >
                        <div className="bg-primary/10 p-3 rounded-2xl border border-primary/20">
                            <BrainCircuit className="text-primary w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-foreground">
                                Flashcards Pro
                            </h1>
                            <p className="text-[10px] text-muted font-bold uppercase tracking-widest mt-0.5">Apprentissage Accéléré</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[10px] font-bold text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/10 tracking-wider"
                    >
                        {cards.length} CARTES DANS VOTRE DECK
                    </motion.div>
                </header>

                <main>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setView('review')}
                            disabled={dueCards.length === 0}
                            className="group relative overflow-hidden text-left p-8 rounded-[2rem] bg-primary/5 hover:bg-primary/10 border border-primary/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                            <div className="relative z-10">
                                <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border border-primary/20">
                                    <BookOpen className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-foreground">Réviser</h3>
                                <p className="text-secondary text-sm leading-relaxed max-w-[220px]">
                                    {dueCards.length > 0
                                        ? `${dueCards.length} ${dueCards.length === 1 ? 'carte est prête' : 'cartes sont prêtes'}`
                                        : 'Deck à jour ! Aucune révision prévue'
                                    }
                                </p>
                            </div>
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setView('create')}
                            className="group relative overflow-hidden text-left p-8 rounded-[2rem] bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all"
                        >
                            <div className="relative z-10">
                                <div className="bg-slate-200 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border border-slate-300">
                                    <Plus className="w-6 h-6 text-slate-700" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-foreground">Ajouter</h3>
                                <p className="text-secondary text-sm leading-relaxed max-w-[220px]">
                                    Créez de nouvelles cartes ou importez du JSON
                                </p>
                            </div>
                        </motion.button>
                    </div>

                    <section>
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-bold flex items-center gap-3 text-foreground">
                                Ma Collection
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            </h2>
                        </div>

                        {cards.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] p-12 text-center"
                            >
                                <p className="text-secondary font-medium mb-6">Votre collection est vide.</p>
                                <button
                                    onClick={() => setView('create')}
                                    className="btn-primary"
                                >
                                    Créer ma première carte
                                </button>
                            </motion.div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {cards.map((card, idx) => (
                                    <motion.div
                                        key={card.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-slate-100 hover:border-primary/30 hover:shadow-sm transition-all shadow-sm shadow-slate-200/50"
                                    >
                                        <div className="flex-1 min-w-0 pr-6">
                                            <p className="font-semibold truncate text-foreground">{card.front}</p>
                                            <p className="text-sm text-secondary truncate mt-0.5">{card.back}</p>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-right hidden sm:block">
                                                <p className="text-[10px] text-muted uppercase tracking-widest font-bold mb-0.5">Prochain RDV</p>
                                                <p className="text-xs font-semibold text-primary">{new Date(card.nextReview).toLocaleDateString()}</p>
                                            </div>
                                            <button
                                                onClick={() => deleteCard(card.id)}
                                                className="p-2 text-muted hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </section>
                </main>
            </div>
        </div>
    );
}

export default App;
