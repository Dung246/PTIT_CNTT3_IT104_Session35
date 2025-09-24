import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleTheme } from '../features/theme/themeSlice';

const ThemeSwitcher: React.FC = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);

  const themeStyles: React.CSSProperties =
    mode === 'light'
      ? {
          backgroundColor: '#fff',
          color: '#000',
          padding: '50px',
          textAlign: 'center',
          border: '1px solid #ddd',
        }
      : {
          backgroundColor: '#222',
          color: '#fff',
          padding: '50px',
          textAlign: 'center',
          border: '1px solid #444',
        };

  return (
    <div style={themeStyles}>
      <h2>Chế độ hiện tại: {mode === 'light' ? 'Sáng' : 'Tối'}</h2>
      <button onClick={() => dispatch(toggleTheme())}>
        Chuyển sang {mode === 'light' ? 'Tối' : 'Sáng'}
      </button>
    </div>
  );
};

export default ThemeSwitcher;
