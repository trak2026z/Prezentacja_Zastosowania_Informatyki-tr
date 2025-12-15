import { useState, useEffect } from 'react';
import Button from './components/Button';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-mint-500 text-gray-900 dark:text-white p-10 transition-all">
      <div className="flex justify-end mb-4">
        <Button
          variant="outline"
          onClick={() => setDarkMode(!darkMode)}
          className="!px-4 !py-2 text-sm"
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </Button>
      </div>

      <div className="flex flex-col items-center gap-6 mb-8">
        <div className="flex gap-4">
          <Button variant="primary">
            Primary Button
          </Button>
          <Button variant="secondary">
            Secondary Button
          </Button>
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-brand font-poppins animate-bounce">
          Animation Bounce
        </h2>
      </div>

    </div>
  );
}

export default App;
