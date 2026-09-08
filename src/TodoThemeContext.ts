import { createContext } from 'react';

export const TodoThemeContext = createContext({
  isDarkMode: false,
  toggleTheme: () => {},
});