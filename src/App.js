import React from 'react';
import DynamicFilterableList from './components/DynamicFilterableList';
import PostList from './components/PostList';
import PaginatedList from './components/PaginatedList';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: 20 }}>React List App</h1>
      <DynamicFilterableList />
      <PostList />
      <PaginatedList />
    </div>
  );
}

export default App;
