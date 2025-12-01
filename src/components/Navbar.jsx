import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import styles from './Navbar.module.css';


const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div className={styles.navLeft}>
        <Link to={isAuthenticated ? '/series' : '/'} className={styles.logo}>
          Otaku Portal
        </Link>
        
        {isAuthenticated && (
          <ul className={styles.navMenu}>
            <li>
              <NavLink 
                to="/series" 
                className={({ isActive }) => isActive ? styles.active : ''}
              >
                Séries
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/mangas"
                className={({ isActive }) => isActive ? styles.active : ''}
              >
                Mangás
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/noticias"
                className={({ isActive }) => isActive ? styles.active : ''}
              >
                Notícias
              </NavLink>
            </li>
          </ul>
        )}
      </div>
      <div className={styles.navRight}>
        {isAuthenticated ? (
          <>
            <Link to="/perfil" className={styles.navUser}>
              Olá, {user.name}! 
            </Link>
            <Link to="/series" className={styles.navButtonHome}>
              HOME
            </Link>
            <button onClick={logout} className={styles.navButton}>
              Sair
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.navButton}>
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;