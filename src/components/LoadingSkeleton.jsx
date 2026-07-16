import React from 'react';

const LoadingSkeleton = ({ rows = 5, height = 'h-16' }) => (
  <div className="space-y-3">
    {[...Array(rows)].map((_, i) => (
      <div key={i} className={`skeleton ${height}`} />
    ))}
  </div>
);
export default LoadingSkeleton;
