import { useState } from 'react';

export const DateInputModal = ({ onSave }) => {
    const [selectedDate, setSelectedDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedDate) {
            onSave(selectedDate);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="glass-effect rounded-2xl p-8 max-w-md w-full shadow-2xl border border-white/30 animate-slide-up">
                <h2 className="text-3xl font-bold text-white mb-2">Welcome to Her Inner Forecast</h2>
                <p className="text-gray-300 mb-6">When did your last period start?</p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-6"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                        Save & Continue
                    </button>
                </form>
            </div>
        </div>
    );
};
