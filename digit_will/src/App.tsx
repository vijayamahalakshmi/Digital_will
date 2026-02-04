import { useState } from 'react';
import { Login } from './components/Login/Login';
import { Dashboard } from './components/Dashboard/Dashboard';

function App() {
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  const handleLoginSuccess = (name: string) => {
    setCurrentUser(name);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div>
      {currentUser ? (
        <Dashboard user={currentUser} onLogout={handleLogout} />
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;