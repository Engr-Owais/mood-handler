import { useState } from 'react';
import { useForm } from '@formspree/react';
import { Toast } from './Toast';

export const MoodPing = () => {
    // 1. Use Formspree hook
    const [state, handleSubmit] = useForm("xqardkkr");
    // 2. State for the currently selected mood (used in the Toast)
    const [selectedMood, setSelectedMood] = useState('');
    // 3. State to control the visibility of the Toast
    const [showToast, setShowToast] = useState(false);

    const moods = [
        { name: 'Optimistic', emoji: '✨', color: 'from-yellow-500 to-orange-500' },
        { name: 'Low Energy', emoji: '🌙', color: 'from-blue-500 to-indigo-500' },
        { name: 'Need Comfort', emoji: '🤗', color: 'from-pink-500 to-purple-500' },
        { name: 'Pensive', emoji: '🤔', color: 'from-gray-500 to-slate-500' },
        // --- NEW MOODS ADDED HERE ---
        { name: 'Need Chocolates', emoji: '🍫', color: 'from-amber-600 to-yellow-400' },
        { name: 'Need Hugs', emoji: '🫂', color: 'from-teal-500 to-cyan-500' },
        { name: 'Need Love', emoji: '❤️', color: 'from-red-600 to-pink-600' }
    ];

    const handleMoodClick = async (mood) => {
        // Set the mood immediately for a responsive feel and to populate the toast message
        setSelectedMood(mood.name);

        const formData = new FormData();
        formData.append('mood', mood.name);
        formData.append('_subject', `HER INNER FORECAST PING: New Mood ${mood.name}`);

        await handleSubmit(formData);

        // --- APPLYING LOGIC FROM SharedJournal ---
        // Check for success (no errors) and then reset local state.
        if (!state.errors || state.errors.length === 0) {
            // 1. Show the success toast
            setShowToast(true);
            // 2. Clear the selection *after* submission
            // Note: This is an optional but good practice cleanup.
            // If you wanted the button to stay highlighted, you'd skip this.
            setSelectedMood('');
        }
        // The Toast will handle hiding itself and resetting `showToast` via `onClose`.
    };

    return (
        <div className="min-h-[50vh] bg-gradient-to-br from-gray-900 to-gray-800 py-16 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 animate-fade-in">
                    <h2 className="text-4xl font-bold text-white mb-4">How Are You Feeling?</h2>
                    <p className="text-gray-300">Send a quick mood ping</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {moods.map((mood, index) => (
                        <button
                            key={mood.name}
                            // Disabling button while submitting is crucial for preventing double-pings
                            disabled={state.submitting}
                            onClick={() => handleMoodClick(mood)}
                            // You could use `selectedMood === mood.name` here to highlight the selected button,
                            // but since we clear it on successful submit, it only highlights *while* submitting.
                            className={`glass-effect rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-white/20 card-hover ${selectedMood === mood.name && state.submitting ? 'ring-4 ring-offset-2 ring-pink-500 ring-offset-gray-900' : ''}`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* ... (rest of the button content) */}
                            <div className={`text-5xl mb-3 bg-gradient-to-r ${mood.color} bg-clip-text text-transparent`}>
                                {mood.emoji}
                            </div>
                            <p className="text-white font-semibold text-sm">{mood.name}</p>
                        </button>
                    ))}
                </div>

                {state.errors?.length > 0 && (
                    <p className="text-red-400 text-center mt-4">Oops! Something went wrong.</p>
                )}
            </div>

            <Toast
                // Use the state of the *submitted* mood in the message
                message={`Mood ping sent: ${selectedMood || 'A mood'}`}
                show={showToast}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
};