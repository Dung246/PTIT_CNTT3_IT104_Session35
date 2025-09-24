import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setLanguage } from '../features/language/languageSlice';
import type { Language } from '../features/language/languageSlice';

const LanguageSwitcher: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentLang = useAppSelector((state) => state.language.currentLanguage);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setLanguage(e.target.value as Language));
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <select value={currentLang} onChange={handleChange}>
        <option value="vi">Vietnamese</option>
        <option value="en">English</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;