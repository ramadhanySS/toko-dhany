import { useContext } from 'react';
import { ThemeContext } from '../layout/Footer';

function Button() {
  // Langsung membaca nilai dari Provider terdekat di atasnya
  const theme = useContext(ThemeContext);

  return (
    <button className={theme === 'dark' ? 'btn-dark' : 'btn-light'}>
      Tombol Tema {theme}
    </button>
  );
}

export default Button;