import { RouterProvider } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { router } from './routes';
import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import useServiceWorker from './hooks/useServiceWorker';

function App() {
  const [loading, setLoading] = useState(true);
  useServiceWorker();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <HelmetProvider>
      <LanguageProvider>
        <ThemeProvider>
          <RouterProvider router={router} />
        </ThemeProvider>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;
