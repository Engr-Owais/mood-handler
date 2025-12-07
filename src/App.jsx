import { Dashboard } from './components/Dashboard';
import { MoodPing } from './components/MoodPing';
import { SharedJournal } from './components/SharedJournal';
import { VoucherTracker } from './components/VoucherTracker';
import './index.css';

function App() {
  return (
    <div className="dark">
      <Dashboard />
      <MoodPing />
      <SharedJournal />
      <VoucherTracker />
    </div>
  );
}

export default App;
