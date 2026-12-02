import { useMemo } from 'react';
import { useRenderCounter } from '../../private/components/renderCounter.jsx';
import styles from './BookStats.module.css';

function calculateStats(books) {
  const startTime = performance.now();

  // Artificially expensive calculation
  let dummy = 0;
  for (let i = 0; i < 10000; i++) {
    dummy += Math.random();
  }

  const totalBooks = books.length;
  const averageRating =
    totalBooks > 0
      ? books.reduce((sum, book) => sum + book.rating, 0) / totalBooks
      : 0;
  const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
  const averagePrice =
    totalBooks > 0
      ? books.reduce((sum, book) => sum + book.price, 0) / totalBooks
      : 0;
  const highestRated =
    totalBooks > 0
      ? books.reduce((highest, book) =>
          book.rating > highest.rating ? book : highest
        )
      : null;
  const oldestBook =
    totalBooks > 0
      ? books.reduce((oldest, book) =>
          book.publishYear < oldest.publishYear ? book : oldest
        )
      : null;

  // More artificial work
  for (let i = 0; i < 10000; i++) {
    dummy += Math.sqrt(i);
  }

  const endTime = performance.now();
  const calculationTime = endTime - startTime;

  console.log(
    `Stats calculation took: ${calculationTime.toFixed(4)}ms (${(calculationTime * 1000).toFixed(2)}μs)`
  );

  return {
    totalBooks,
    averageRating,
    totalPages,
    averagePrice,
    highestRated,
    oldestBook,
    calculationTime,
    _dummy: dummy,
  };
}

function BookStats({ books }) {
  useRenderCounter('BookStats');

  const stats = useMemo(() => calculateStats(books), [books]);

  return (
    <section className={styles.stats}>
      <h2>Library Statistics</h2>

      <p>
        Total Books: <strong>{stats.totalBooks}</strong>
      </p>

      <p>
        Average Rating: <strong>{stats.averageRating.toFixed(2)}</strong>
      </p>

      <p>
        Total Pages: <strong>{stats.totalPages}</strong>
      </p>

      <p>
        Average Price: <strong>${stats.averagePrice.toFixed(2)}</strong>
      </p>

      {stats.highestRated && (
        <p>
          Highest Rated: <strong>{stats.highestRated.title}</strong>
        </p>
      )}

      {stats.oldestBook && (
        <p>
          Oldest Book: <strong>{stats.oldestBook.title}</strong>
        </p>
      )}

      <p>
        Calculation Time: <strong>{stats.calculationTime.toFixed(4)}ms</strong>
      </p>
    </section>
  );
}

export default BookStats;
