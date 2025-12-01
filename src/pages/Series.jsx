import { useState, useEffect } from 'react';
import { getAnimes } from '../services/kitsuApi.js';
import MediaCard from '../components/MediaCard.jsx';
import styles from './MediaList.module.css';

const Series = () => {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchAnimes = async () => {
      try {
        setError(null);
        setLoading(true);
        const response = await getAnimes();
        setAnimes(response.data.data);
      } catch (err) {
        setError('Falha ao carregar os animes.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnimes();
  }, []);
  if (loading) {
    return <div className={styles.mediaContainer}><p>Carregando...</p></div>;
  }
  if (error) {
    return <div className={styles.mediaContainer}><p>{error}</p></div>;
  }

  return (
    <div className={styles.mediaContainer}>
      <h1 className={styles.mediaTitle}>Animes</h1>
      <div className={styles.mediaGrid}>
        {animes.map((anime) => (
          <MediaCard 
            key={anime.id}
            
            title={anime.attributes.canonicalTitle}
            imageUrl={anime.attributes.posterImage.medium || anime.attributes.posterImage.small}
          />
        ))}
      </div>
    </div>
  );
};

export default Series;