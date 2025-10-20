import React, { useState } from 'react';

export default function LabelPJ({ texto }) {
  const [valor] = useState(texto);

  return (
    <label className="block text-base font-medium text-gray-900 mb-1">
      {valor}
    </label>
  );
}