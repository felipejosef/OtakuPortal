import styles from './MediaCard.module.css';

const MediaCard = ({ title, imageUrl }) => {
  return (
    <a href="#" className={styles.card}>
      <div className={styles.cardImageContainer}>
        <img 
          src={imageUrl} 
          alt={`Poster de ${title}`} 
          className={styles.cardImage} 
          loading="lazy"
        />
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{title}</h3>
      </div>
    </a>
  );
};

export default MediaCard;