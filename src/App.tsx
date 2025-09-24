import React from 'react';
import Counter from './components/Counter';
import RandomList from './components/RandomList';
import ThemeSwitcher from './components/ThemeSwitcher';
import ViewModeToggle from './components/ViewModeToggle';
import DisplayList from './components/DisplayList';
import Sidebar from './components/Sidebar';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useAppSelector } from './app/hooks';
import { translations } from './translations';
const App: React.FC = () => {
  const lang = useAppSelector((state) => state.language.currentLanguage);
  const t = translations[lang];
  return (
    <div>
      <Counter />
      <hr />
      <RandomList />
      <ThemeSwitcher />
      <div style={{ padding: '20px' }}>
        <ViewModeToggle />
        <DisplayList />
      </div>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ padding: 20 }}>
          <h1>Nội dung chính ở đây</h1>
        </div>
      </div>
       <div style={{ padding: 30 }}>
      <LanguageSwitcher />
      <h1>{t.title}</h1>
    </div>
    </div>
  );
};

export default App;