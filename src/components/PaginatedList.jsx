import React, { useState, useEffect } from 'react';

const totalPages = 5;

function fetchPage(page) {
  // Simulate fetching paginated data with delay and error sometimes
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.1) return reject(new Error('Random API error'));
      const items = Array.from({ length: 5 }, (_, i) => ({
        id: (page - 1) * 5 + i + 1,
        title: `Item #${(page - 1) * 5 + i + 1}`,
      }));
      resolve({ items, page, totalPages });
    }, 1000);
  });
}

function PaginatedList() {
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPage = (pageToLoad) => {
    setLoading(true);
    setError(null);
    fetchPage(pageToLoad)
      .then(res => {
        setItems(prev => [...prev, ...res.items]);
        setPage(res.page);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPage(1);
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: 'auto', marginTop: 40 }}>
      <h2>Paginated List</h2>

      <ul style={{ padding: 0, listStyle: 'none' }}>
        {items.map(item => (
          <li
            key={item.id}
            style={{ border: '1px solid #ccc', marginBottom: 8, padding: 10, borderRadius: 4 }}
          >
            {item.title}
          </li>
        ))}
      </ul>

      {loading && <p>Loading...</p>}

      {error && (
        <div>
          <p style={{ color: 'red' }}>Error: {error.message}</p>
          <button onClick={() => loadPage(page)}>Retry</button>
        </div>
      )}

      {!loading && !error && page < totalPages && (
        <button onClick={() => loadPage(page + 1)}>Load More</button>
      )}

      {page >= totalPages && <p>End of list.</p>}
    </div>
  );
}

export default PaginatedList;
