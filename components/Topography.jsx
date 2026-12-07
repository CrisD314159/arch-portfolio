import React from 'react';

/**
 * Placeholder Topography component.
 * The real component from shadcn/react-bits cannot be installed (invalid package name),
 * so we provide a simple animated placeholder that occupies the full container.
 */
export default function Topography(props) {
  // Render a full‑size div with a subtle animated background using CSS.
  return (
    <div
      className="w-full h-full"
      style={{
        background: `radial-gradient(circle at 50% 50%, ${props.color || '#6b5837'} 0%, transparent 70%)`,
        animation: 'pulse 4s ease-in-out infinite',
        opacity: props.opacity ?? 1,
      }}
    />
  );
}

// Simple keyframes for the placeholder animation
const style = document.createElement('style');
style.innerHTML = `@keyframes pulse { 0% { opacity: 0.6; } 50% { opacity: 1; } 100% { opacity: 0.6; } }`;
document.head.appendChild(style);
