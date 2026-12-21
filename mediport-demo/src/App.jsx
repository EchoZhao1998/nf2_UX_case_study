import { useState } from 'react';
import AppHeader from './components/AppHeader.jsx';
import SummaryTabs, { TABS } from './components/SummaryTabs.jsx';
import SnapshotScreen from './screens/SnapshotScreen.jsx';
import ComingSoon from './screens/ComingSoon.jsx';
import { patient } from './data/patient.js';
import './App.css';

export default function App() {
  const [tab, setTab] = useState('snapshot');
  const label = TABS.find((t) => t.id === tab).label;

  return (
    <div className="app-shell">
      <AppHeader onBack={() => setTab('snapshot')} />
      <SummaryTabs active={tab} onChange={setTab} />
      <main role="tabpanel" aria-label={label}>
        {tab === 'snapshot' ? <SnapshotScreen patient={patient} /> : <ComingSoon title={label} />}
      </main>
    </div>
  );
}
