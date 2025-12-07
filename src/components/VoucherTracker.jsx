import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Toast } from './Toast';

export const VoucherTracker = () => {
    const [vouchers, setVouchers] = useLocalStorage('supportVouchers', {
        back: 3,
        chore: 3,
        takeout: 3
    });

    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const voucherTypes = [
        {
            key: 'back',
            name: 'Back Massage',
            emoji: '💆',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            key: 'chore',
            name: 'Chore Skip',
            emoji: '🧹',
            color: 'from-green-500 to-emerald-500'
        },
        {
            key: 'takeout',
            name: 'Takeout Choice',
            emoji: '🍕',
            color: 'from-orange-500 to-red-500'
        }
    ];

    const handleRedeem = (voucherKey, voucherName) => {
        if (vouchers[voucherKey] > 0) {
            setVouchers({
                ...vouchers,
                [voucherKey]: vouchers[voucherKey] - 1
            });
            setToastMessage(`${voucherName} Voucher Redeemed! 🎉`);
            setShowToast(true);
        }
    };

    return (
        <div className="min-h-[60vh] bg-gradient-to-br from-pink-900 to-rose-900 py-16 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 animate-fade-in">
                    <h2 className="text-4xl font-bold text-white mb-4">Support Vouchers</h2>
                    <p className="text-gray-300">Redeem when you need extra care</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {voucherTypes.map((voucher, index) => (
                        <div
                            key={voucher.key}
                            className="glass-effect rounded-2xl p-8 border border-white/20 animate-slide-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className={`text-6xl mb-4 bg-gradient-to-r ${voucher.color} bg-clip-text text-transparent`}>
                                {voucher.emoji}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4">{voucher.name}</h3>

                            <div className="flex items-center justify-between mb-6">
                                <span className="text-gray-300">Remaining:</span>
                                <span className="text-3xl font-bold text-white">{vouchers[voucher.key]}</span>
                            </div>

                            <button
                                onClick={() => handleRedeem(voucher.key, voucher.name)}
                                disabled={vouchers[voucher.key] === 0}
                                className={`w-full px-6 py-3 bg-gradient-to-r ${voucher.color} text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                            >
                                {vouchers[voucher.key] > 0 ? 'Redeem' : 'No More Left'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <Toast
                message={toastMessage}
                show={showToast}
                onClose={() => setShowToast(false)}
            />
        </div>
    );
};
