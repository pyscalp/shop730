import React, { forwardRef } from 'react';

const Textarea = forwardRef(({ label, name, error, rows = 4, ...rest }, ref) => {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-lightText text-sm font-semibold mb-2">
          {label}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        rows={rows}
        ref={ref}
        className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-primary focus:ring-primary/50'
        }`}
        {...rest}
      ></textarea>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea'; // Add display name for forwardRef
export default Textarea;