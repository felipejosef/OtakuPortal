import { useState, useEffect } from 'react';
import { getMangas } from '../services/kitsuApi.js';
import MediaCard from '../components/MediaCard.jsx';
import styles from './MediaList.module.css';

const Mangas = () => {
  const [mangas, setMangas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchMangas = async () => {
      try {
        setError(null);
        setLoading(true);
        const response = await getMangas();
        setMangas(response.data.data);
      } catch (err) {
        setError('Falha ao carregar os mangás.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMangas();
  }, []);

  if (loading) {
    return <div className={styles.mediaContainer}><p>Carregando...</p></div>;
  }

  if (error) {
    return <div className={styles.mediaContainer}><p>{error}</p></div>;
  }

  return (
    <div className={styles.mediaContainer}>
      <h1 className={styles.mediaTitle}>Mangás</h1>
      
      <div className={styles.mediaGrid}>
        {mangas.map((manga) => (
         <MediaCard 
            key={manga.id}
            title={manga.attributes.canonicalTitle}
            imageUrl={manga.attributes.posterImage.medium || manga.attributes.posterImage.small}
/>
        ))}
      </div>
    </div>
  );
};

export default Mangas;