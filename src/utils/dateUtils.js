// Calculate current cycle day based on period start date
export const calculateCycleDay = (lastPeriodStartDate) => {
    if (!lastPeriodStartDate) return 1;

    const startDate = new Date(lastPeriodStartDate);
    const today = new Date();

    // Reset time to start of day for accurate calculation
    startDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Calculate day in 28-day cycle (1-28)
    const cycleDay = (diffDays % 28) + 1;

    return cycleDay;
};

// Format date for display
export const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

// Get today's date in YYYY-MM-DD format
export const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
};
