import React from 'react';

// A very simple placeholder shape
const PlaceholderSvg: React.FC<{ color?: string }> = ({ color = '#888' }) => (
  <svg width="100" height="100" viewBox="0 0 100 100">
    <rect width="100" height="100" rx="10" fill={color} />
  </svg>
);

export default PlaceholderSvg;
