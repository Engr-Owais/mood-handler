import { useState } from 'react';
import { useForm } from '@formspree/react';
import { getTodayString } from '../utils/dateUtils';
import { Toast } from './Toast';

export const SharedJournal = () => {
    const [state, handleSubmit] = useForm("xkgdzdzw");
    const [journalText, setJournalText] = useState('');
    const [showToast, setShowToast] = useState(false);

    const onSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('entry_date', getTodayString());
        formData.append('journal_text', journalText);

        await handleSubmit(formData);

        if (!state.errors || state.errors.length === 0) {
            setJournalText('');
            setShowToast(true);
        }
    };

    return (
        <div className="min-h-[60vh] bg-gradient-to-br from-indigo-900 to-purple-900 py-16 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 animate-fade-in">
                    <h2 className="text-4xl font-bold text-white mb-4">Shared Journal</h2>
                    <p className="text-gray-300">Share your thoughts and feelings</p>
                </div>

                <form onSubmit={onSubmit} className="animate-slide-up">
                    <div className="glass-effect rounded-2xl p-8 border border-white/20">
                        <textarea
                            value={journalText}
                            onChange={(e) => setJournalText(e.target.value)}
                            placeholder="What's on your mind today...?"
                            rows={8}
                            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                            required
                        />

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={state.submitting}
                                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {state.submitting ? 'Submitting...' : 'Submit Entry'}
                            </button>
                        </div>
                    </div>

                    {state.errors?.length > 0 && (
                        <p className="text-red-400 text-center mt-4">Error submitting journal entry.</p>
                    )}
                </form>
            </div>

            <Toast
                message="Journal entry saved! ✨"
                show={showToast}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
};
