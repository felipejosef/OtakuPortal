import MediaCard from '../components/MediaCard.jsx';
import styles from './MediaList.module.css';

const fakeNews = [
  { id: 1, title: 'Nova Temporada de Anime Anunciada!', imageUrl: 'https://images-cdn.ubuy.co.in/633ff1157e3fbc25557517c8-one-piece-poster-japanese-anime-posters.jpg' },
  { id: 2, title: 'Mangá Popular Atinge 100 Milhões de Cópias', imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.odP2KMDUaxOF3Ya605He7gHaKf?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 3, title: 'Evento de Anime em Tóquio: Confira os Destaques', imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.o86ZSVBXpmpogmlJdqzHUwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 4, title: 'Estúdio Famoso Revela Novo Projeto Original', imageUrl: 'https://i.pinimg.com/originals/a5/9b/a1/a59ba14d94ac2cde5947fef2f3c570c4.jpg' },
];

const Noticias = () => {
  return (
    <div className={styles.mediaContainer}>
      <h1 className={styles.mediaTitle}>Notícias</h1>
      
      <div className={styles.mediaGrid}>
        {fakeNews.map((news) => (
          <MediaCard 
            key={news.id}
            title={news.title}
            imageUrl={news.imageUrl}
          />
        ))}
      </div>
    </div>
  );
};

export default Noticias;