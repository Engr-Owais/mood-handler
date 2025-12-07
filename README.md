# Her Inner Forecast

A production-ready React application for menstrual cycle tracking with mood logging, journaling, and support voucher management.

## Features

- **28-Day Cycle Tracking**: Automatic phase detection with beautiful gradient backgrounds
- **Mood Ping**: Quick mood tracking with Formspree integration
- **Shared Journal**: Private journaling with cloud backup via Formspree
- **Support Vouchers**: Redeem care vouchers stored in LocalStorage
- **Dark Mode**: Sleek dark aesthetic with smooth transitions
- **Lottie Animations**: Engaging animations for each cycle phase

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Formspree

You need to create two Formspree forms:

1. **Mood Ping Form** (Endpoint A)
   - Go to [Formspree.io](https://formspree.io) and create a new form
   - Copy the form ID
   - In `src/components/MoodPing.jsx`, replace `YOUR_FORMSPREE_MOOD_ID` with your form ID

2. **Journal Form** (Endpoint B)
   - Create another form in Formspree
   - Connect it to Google Sheets for storage
   - Copy the form ID
   - In `src/components/SharedJournal.jsx`, replace `YOUR_FORMSPREE_JOURNAL_ID` with your form ID

### 3. Optional: Customize Lottie Animations

Replace the placeholder Lottie URLs in `src/data/phaseData.js` with your preferred animations from [LottieFiles](https://lottiefiles.com/).

### 4. Run Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

## Project Structure

```
fiance_period/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── MoodPing.jsx
│   │   ├── SharedJournal.jsx
│   │   ├── VoucherTracker.jsx
│   │   ├── DateInputModal.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── phaseData.js
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   └── dateUtils.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
└── package.json
```

## Technologies Used

- **React 18** with Vite
- **Tailwind CSS** for styling
- **@lottiefiles/react-lottie-player** for animations
- **@formspree/react** for form handling
- **LocalStorage** for data persistence

## Cycle Phases

1. **The Reset** (Days 1-7): Menstrual phase - Deep rest & recovery
2. **The Rising Sun** (Days 8-14): Follicular phase - High energy & planning
3. **The Full Moon** (Days 15-18): Ovulatory phase - Peak social & clarity
4. **The Cozy Nest** (Days 19-28): Luteal phase - Introversion & focus

## License

MIT
