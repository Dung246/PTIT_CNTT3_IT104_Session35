import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import themeReducer from '../features/theme/themeSlice';
import randomListReducer from '../features/randomList/randomListSlice';
import viewModeReducer from '../features/viewMode/ViewMode';
import sidebarReducer from '../features/sidebar/sidebarSlice';
import languageReducer from '../features/language/languageSlice';
export const store = configureStore({
  reducer: {
    counter: counterReducer,
     theme: themeReducer,
     randomList: randomListReducer,
     viewMode: viewModeReducer,
     sidebar: sidebarReducer,
      language: languageReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;