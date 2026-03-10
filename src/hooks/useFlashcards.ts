import { useState, useEffect } from 'react';
import { Flashcard, ReviewGrade } from '../types';
import { calculateSRS } from '../lib/srs';

const STORAGE_KEY = 'flashcards_app_data';

export function useFlashcards() {
    const [cards, setCards] = useState<Flashcard[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            setCards(JSON.parse(stored));
        }
    }, []);

    const saveCards = (newCards: Flashcard[]) => {
        setCards(newCards);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newCards));
    };

    const addCard = (front: string, back: string) => {
        const newCard: Flashcard = {
            id: crypto.randomUUID(),
            front,
            back,
            interval: 0,
            repetition: 0,
            efactor: 2.5,
            nextReview: new Date().toISOString(),
            createdAt: new Date().toISOString(),
        };
        saveCards([...cards, newCard]);
    };

    const importCards = (jsonString: string) => {
        try {
            const imported = JSON.parse(jsonString);
            const newCards = Array.isArray(imported) ? imported : [imported];

            const sanitized = newCards.map((c: any) => ({
                id: c.id || crypto.randomUUID(),
                front: c.front || '',
                back: c.back || '',
                interval: c.interval || 0,
                repetition: c.repetition || 0,
                efactor: c.efactor || 2.5,
                nextReview: c.nextReview || new Date().toISOString(),
                createdAt: c.createdAt || new Date().toISOString(),
            }));

            saveCards([...cards, ...sanitized]);
            return true;
        } catch (e) {
            console.error('Failed to import cards', e);
            return false;
        }
    };

    const reviewCard = (id: string, grade: ReviewGrade) => {
        const newCards = cards.map((card) => {
            if (card.id === id) {
                const result = calculateSRS(grade, card.repetition, card.interval, card.efactor);
                return {
                    ...card,
                    ...result,
                    nextReview: result.nextReview.toISOString(),
                };
            }
            return card;
        });
        saveCards(newCards);
    };

    const deleteCard = (id: string) => {
        saveCards(cards.filter(c => c.id !== id));
    };

    return {
        cards,
        addCard,
        importCards,
        reviewCard,
        deleteCard,
    };
}
