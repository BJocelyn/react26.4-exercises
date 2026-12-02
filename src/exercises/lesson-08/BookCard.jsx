import { memo } from 'react';
import {
  useRenderCounter,
  RenderCounter,
} from '../../private/components/renderCounter.jsx';
import styles from './BookCard.module.css';

function BookCard({ book, isFavorite, onToggleFavorite }) {
  const { count } = useRenderCounter('BookCard');

  return (
    <div className={styles.cardContainer}>
      <RenderCounter
        componentName="BookCard"
        count={count}
        className={styles.renderCounter}
      />

      <h3 className={styles.cardTitle}>{book.title}</h3>

      <p className={styles.cardAuthor}>
        {book.author} ({book.publishYear})
      </p>

      <div className={styles.cardGenres}>
        {book.genres.map((genre) => (
          <span key={genre}>{genre} </span>
        ))}
      </div>

      <div className={styles.cardDetails}>
        <p>Rating: {book.rating}</p>
        <p>Pages: {book.pages}</p>
        <p>Price: ${book.price}</p>
      </div>

      <button
        className={`${styles.favoriteButton} ${
          isFavorite ? styles.remove : styles.add
        }`}
        onClick={() => onToggleFavorite(book.id)}
      >
        {isFavorite ? '💔 Remove from Favorites' : '❤️ Add to Favorites'}
      </button>
    </div>
  );
}

export default memo(BookCard);
