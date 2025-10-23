import React, { useState, useEffect } from 'react';

const mockItems = [
  { id: 1, name: 'Apple', category: 'Fruit', price: 1.5 },
  { id: 2, name: 'Banana', category: 'Fruit', price: 0.75 },
  { id: 3, name: 'Carrot', category: 'Vegetable', price: 0.6 },
  { id: 4, name: 'Broccoli', category: 'Vegetable', price: 1.2 },
  { id: 5, name: 'Steak', category: 'Meat', price: 8.0 },
  { id: 6, name: 'Chicken Breast', category: 'Meat', price: 6.5 },
];

function DynamicFilterableList() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({
    name: '',
    category: '',
    priceRange: [0, 10],
  });

  useEffect(() => {
    // Mock fetch delay
    setTimeout(() => {
      setItems(mockItems);
    }, 500);
  }, []);

  // Extract unique categories
  const categories = Array.from(new Set(items.map(i => i.category)));

  // Filter logic
  const filteredItems = items.filter(({ name, category, price }) => {
    const nameMatch = name.toLowerCase().includes(filters.name.toLowerCase());
    const categoryMatch = filters.category ? category === filters.category : true;
    const priceMatch = price >= filters.priceRange[0] && price <= filters.priceRange[1];
    return nameMatch && categoryMatch && priceMatch;
  });

  // Price slider min/max
  const prices = items.map(i => i.price);
  const minPrice = Math.min(...prices, 0);
  const maxPrice = Math.max(...prices, 10);

  // URL sync (bonus)
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.name) params.set('name', filters.name);
    if (filters.category) params.set('category', filters.category);
    if (filters.priceRange[0] !== minPrice) params.set('minPrice', filters.priceRange[0]);
    if (filters.priceRange[1] !== maxPrice) params.set('maxPrice', filters.priceRange[1]);
    const query = params.toString();
    window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
  }, [filters, minPrice, maxPrice]);

  // Initialize from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFilters({
      name: params.get('name') || '',
      category: params.get('category') || '',
      priceRange: [
        parseFloat(params.get('minPrice')) || minPrice,
        parseFloat(params.get('maxPrice')) || maxPrice,
      ],
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minPrice, maxPrice]);

  return (
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <h2>Dynamic Filterable List</h2>
      <input
        placeholder="Filter by name"
        value={filters.name}
        onChange={e => setFilters(f => ({ ...f, name: e.target.value }))}
        style={{ width: '100%', padding: 8, marginBottom: 12 }}
      />

      <select
        value={filters.category}
        onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
        style={{ width: '100%', padding: 8, marginBottom: 12 }}
      >
        <option value="">All Categories</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <label>
        Price Range: {filters.priceRange[0]} - {filters.priceRange[1]}
      </label>
      <input
        type="range"
        min={minPrice}
        max={maxPrice}
        value={filters.priceRange[0]}
        onChange={e =>
          setFilters(f => [
            +e.target.value,
            Math.max(+e.target.value, f.priceRange[1]),
          ].sort((a,b) => a-b))
        }
        style={{ width: '48%', marginRight: '4%' }}
      />
      <input
        type="range"
        min={minPrice}
        max={maxPrice}
        value={filters.priceRange[1]}
        onChange={e =>
          setFilters(f => [
            Math.min(+e.target.value, f.priceRange[0]),
            +e.target.value,
          ].sort((a,b) => a-b))
        }
        style={{ width: '48%' }}
      />

      <ul style={{ marginTop: 20, padding: 0, listStyle: 'none' }}>
        {filteredItems.length === 0 && <li>No items match your filters.</li>}
        {filteredItems.map(({ id, name, category, price }) => (
          <li
            key={id}
            style={{
              border: '1px solid #ddd',
              padding: 12,
              marginBottom: 8,
              borderRadius: 4,
            }}
          >
            <strong>{name}</strong> - {category} - ${price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DynamicFilterableList;
