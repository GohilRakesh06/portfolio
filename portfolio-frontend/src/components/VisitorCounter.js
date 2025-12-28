// frontend/src/components/VisitorCounter.js
import React, { useEffect, useState } from 'react';

function VisitorCounter({ api }) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    // Increment visit count on load
    api.get('/visit').then(res => setCount(res.data.count));
  }, [api]);

  return (
    <section id="visits">
      <h2>Visitor Count</h2>
      {count !== null && <p>This page has been visited {count} times.</p>}
    </section>
  );
}

export default VisitorCounter;

