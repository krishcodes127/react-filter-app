import React from 'react';
import { useFetch } from '../hooks/useFetch';

function PostList() {
  const { data, error, loading, retry } = useFetch('https://httpbin.org/delay/2?query=abcd');

  return (
    <div style={{ maxWidth: 600, margin: 'auto', marginTop: 40 }}>
      <h2>Post List</h2>
      {loading && <p>Loading posts...</p>}
      {error && (
        <div>
          <p style={{ color: 'red' }}>Error: {error.message}</p>
          <button onClick={retry}>Retry</button>
        </div>
      )}
      {data && (
        <ul>
          {/* The httpbin delay endpoint returns JSON with args, headers, etc. 
              We'll mock "posts" for demonstration */}
          <li>Post title: Query param: {data.args.query}</li>
          <li>Post title: Hello from httpbin!</li>
          <li>Post title: This is a mocked post.</li>
        </ul>
      )}
    </div>
  );
}

export default PostList;
