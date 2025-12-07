import { useState, useEffect } from 'react';
import { Player } from '@lottiefiles/react-lottie-player';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calculateCycleDay } from '../utils/dateUtils';
import { PHASE_DATA } from '../data/phaseData';
import { DateInputModal } from './DateInputModal';

export const Dashboard = () => {
    const [lastPeriodStartDate, setLastPeriodStartDate] = useLocalStorage('lastPeriodStartDate', null);
    const [showModal, setShowModal] = useState(false);
    const [cycleDay, setCycleDay] = useState(1);
    const [phaseData, setPhaseData] = useState(PHASE_DATA[1]);

    useEffect(() => {
        if (!lastPeriodStartDate) {
            setShowModal(true);
        } else {
            updatePhaseData();
        }
    }, [lastPeriodStartDate]);

    const updatePhaseData = () => {
        const day = calculateCycleDay(lastPeriodStartDate);
        setCycleDay(day);
        setPhaseData(PHASE_DATA[day]);
    };

    const handleDateSave = (date) => {
        setLastPeriodStartDate(date);
        setShowModal(false);
        updatePhaseData();
    };

    const handleReset = () => {
        setLastPeriodStartDate(null);
        setShowModal(true);
    };

    return (
        <>
            {showModal && <DateInputModal onSave={handleDateSave} />}

            <div className={`min-h-screen ${phaseData.color_class} transition-all duration-700 py-12 px-4`}>
                <div className="max-w-4xl mx-auto">
                    {/* Header with Reset Button */}
                    <div className="text-center mb-12 animate-fade-in relative">
                        <button
                            onClick={handleReset}
                            className="absolute top-0 right-0 px-4 py-2 glass-effect rounded-lg text-white text-sm hover:bg-white/20 transition-all duration-300"
                            title="Reset and enter new date"
                        >
                            🔄 Reset Date
                        </button>
                        <p className="text-white/80 text-sm mb-2">Day {cycleDay} of 28</p>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                            {phaseData.phase_name}
                        </h1>
                        <p className="text-2xl text-white/90 font-light">{phaseData.forecast_text}</p>
                    </div>

                    {/* Lottie Animation */}
                    <div className="flex justify-center mb-12 animate-slide-up">
                        <div className="w-64 h-64 glass-effect rounded-full p-4 flex items-center justify-center">
                            <Player
                                autoplay
                                loop
                                src={phaseData.lottie_animation}
                                style={{ height: '200px', width: '200px' }}
                            />
                        </div>
                    </div>

                    {/* Pillars */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        {phaseData.pillars.map((pillar, index) => (
                            <div
                                key={index}
                                className="glass-effect rounded-xl p-6 text-center card-hover border border-white/20"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <p className="text-white text-lg font-semibold">{pillar}</p>
                            </div>
                        ))}
                    </div>

                    {/* YouTube Music Button */}
                    <div className="text-center animate-fade-in">
                        <a
                            href={phaseData.spotify_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-full hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            🎵 Listen on YouTube Music
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};
