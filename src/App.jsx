import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SimulationForm from './views/SimulationForm';
import LiveDashboard from './views/LiveDashboard';
import Navbar from './components/Navbar';
import HistoryLogs from './views/HistoryLogs';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50"> 
        <Navbar /> 
        
        <main className="container mx-auto px-4 pb-20">
          <Routes>
            <Route path="/" element={<SimulationForm />} />
            <Route path="/dashboard/:id" element={<LiveDashboard />} />
            <Route path="/history" element={<HistoryLogs />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;