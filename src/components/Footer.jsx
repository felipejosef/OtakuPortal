import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerLinks}>
        <a href="#">Termos de Serviço</a>
        <a href="#">Política de Privacidade</a>
      </div>
      <p>Emerson Alves, Felipe José, Franciely Vieira, Gabriel Antônio e Gabriel Henrique</p>
    </footer>
  );
};

export default Footer;