import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import FriendNameInput from './components/FriendNameInput';
import Dashboard from './components/Dashboard';

function App() {
  const [step, setStep] = useState('welcome'); // 'welcome', 'input', 'dashboard'
  const [names, setNames] = useState({ userName: '', friendName: '' });

  const handleStart = () => setStep('input');
  
  const handleNamesSubmit = (userName, friendName) => {
    setNames({ userName, friendName });
    setStep('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-lavender-200 to-pink-200 text-gray-800 font-poppins selection:bg-pink-300">
      {step === 'welcome' && <WelcomeScreen onStart={handleStart} />}
      {step === 'input' && <FriendNameInput onSubmit={handleNamesSubmit} />}
      {step === 'dashboard' && <Dashboard names={names} />}
    </div>
  );
}

export default App;
