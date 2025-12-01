import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <header className={styles.hero}>
        <h1>Bem-vindo ao Otaku Portal</h1>
        <p>Sua plataforma para descobrir e organizar animes e mangás.</p>
        <div className={styles.ctaButtons}>
          <Link to="/login" className={styles.ctaButtonPrimary}>
            Fazer Login
          </Link>
          <Link to="/register" className={styles.ctaButtonSecondary}>
            Criar Conta
          </Link>
        </div>
        <Link to="/login" className={styles.browseLink}>
          Navegar pelo conteúdo →
        </Link>
      </header>
    </div>
  );
};

export default Home;