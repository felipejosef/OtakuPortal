import { useAuth } from '../hooks/useAuth';
import styles from './AuthForm.module.css'; 

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className={styles.authContainer}>
      <div className={styles.authForm}>
        <h2>Perfil do Usuário</h2>
        <div className={styles.formGroup}>
          <label>Nome</label>
          <input type="text" value={user.name} readOnly />
        </div>
        
        <div className={styles.formGroup}>
          <label>Email</label>
          <input type="email" value={user.email} readOnly />
        </div>

        <div className={styles.formGroup}>
          <label>Plano</label>
          <input type="text" value="Plano Premium (Fake)" readOnly />
        </div>
      </div>
    </div>
  );
};

export default Profile;