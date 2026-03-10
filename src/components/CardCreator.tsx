import { useState } from 'react';
import { Clipboard, Plus, X, Upload } from 'lucide-react';
import { motion } from 'framer-motion';

interface CardCreatorProps {
    onAdd: (front: string, back: string) => void;
    onImport: (json: string) => boolean;
    onBack: () => void;
}

export const CardCreator: React.FC<CardCreatorProps> = ({ onAdd, onImport, onBack }) => {
    const [front, setFront] = useState('');
    const [back, setBack] = useState('');
    const [importJson, setImportJson] = useState('');
    const [mode, setMode] = useState<'manual' | 'import'>('manual');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (front && back) {
            onAdd(front, back);
            setFront('');
            setBack('');
        }
    };

    const handleImport = () => {
        if (onImport(importJson)) {
            setImportJson('');
            onBack();
        } else {
            alert('Format JSON invalide.');
        }
    };

    return (
        <div className="w-full max-w-2xl px-4 flex flex-col">
            <header className="flex items-center justify-between mb-8 px-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Ajouter</h2>
                <button onClick={onBack} className="p-3 bg-white hover:bg-slate-50 rounded-2xl border border-slate-200 shadow-sm transition-all">
                    <X className="w-6 h-6 text-foreground" />
                </button>
            </header>

            <div className="flex gap-2 mb-10 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                <button
                    onClick={() => setMode('manual')}
                    className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest transition-all ${mode === 'manual' ? 'bg-white text-primary shadow-md border border-slate-100' : 'text-secondary hover:text-foreground'}`}
                >
                    <Plus className="w-4 h-4" /> Manuel
                </button>
                <button
                    onClick={() => setMode('import')}
                    className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest transition-all ${mode === 'import' ? 'bg-white text-primary shadow-md border border-slate-100' : 'text-secondary hover:text-foreground'}`}
                >
                    <Clipboard className="w-4 h-4" /> Import JSON
                </button>
            </div>

            <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50"
            >
                {mode === 'manual' ? (
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Recto</label>
                            <textarea
                                value={front}
                                onChange={(e) => setFront(e.target.value)}
                                className="min-h-[140px] w-full text-lg leading-relaxed focus:ring-0 bg-slate-50 border-slate-200"
                                placeholder="La question..."
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Verso</label>
                            <textarea
                                value={back}
                                onChange={(e) => setBack(e.target.value)}
                                className="min-h-[140px] w-full text-lg leading-relaxed focus:ring-0 bg-slate-50 border-slate-200"
                                placeholder="La réponse..."
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={!front || !back}
                            className="w-full btn-primary py-5 rounded-2xl font-bold tracking-widest uppercase text-xs"
                        >
                            Ajouter la carte
                        </button>
                    </form>
                ) : (
                    <div className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">JSON</label>
                            <textarea
                                value={importJson}
                                onChange={(e) => setImportJson(e.target.value)}
                                className="min-h-[300px] w-full font-mono text-xs focus:ring-0 bg-slate-50 border-slate-200"
                                placeholder='[ { "front": "Q1", "back": "A1" } ]'
                            />
                        </div>
                        <button
                            onClick={handleImport}
                            disabled={!importJson}
                            className="w-full btn-primary py-5 rounded-2xl font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
                        >
                            <Upload className="w-4 h-4" /> Fusionner
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};
