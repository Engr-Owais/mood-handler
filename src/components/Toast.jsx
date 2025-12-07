import { useState, useEffect } from 'react';

export const Toast = ({ message, show, onClose }) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [show, onClose]);

    if (!show) return null;

    return (
        <div className="fixed bottom-8 right-8 z-50 animate-slide-up">
            <div className="glass-effect px-6 py-4 rounded-lg shadow-2xl border border-white/30">
                <p className="text-white font-medium">{message}</p>
            </div>
        </div>
    );
};
