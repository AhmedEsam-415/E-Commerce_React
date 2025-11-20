import { useEffect, useState } from 'react';
import { Box, createTheme, CssBaseline, ThemeProvider } from '@mui/material';

import Header1 from './components/header/Header1';
import Header2 from './components/header/Header2';
import Header3 from './components/header/Header3';
import Hero from './components/heroHeader/Hero';
import IconSection from './components/heroHeader/IconSection';
import Main from './components/mainContent/Main';
import Footer from './components/footer/Footer';
import ScrollTop from './components/scroll/ScrollTop';

function App() {
  //! (Dark \ Light) => Mode
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('mode') === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('mode', mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const Theme = createTheme({
    palette: {
      mode: mode,
    },
  });

  return (
    <ThemeProvider theme={Theme}>
      <CssBaseline />
      <Header1 toggleMode={toggleMode} />
      <Header2 />
      <Header3 />

      <Box bgcolor={mode === 'light' ? '#f3f3f3' : '#1d2021'}>
        <Hero />
        <IconSection />
        <Main />
      </Box>

      <Footer />

      <ScrollTop />
    </ThemeProvider>
  );
}

export default App;
