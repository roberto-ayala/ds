import { useState } from 'react';

export default function ButtonReactExample() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <sd-button
        variant="primary"
        onClick={() => setCount(c => c + 1)}
      >
        Clicked {count} times
      </sd-button>
    </div>
  );
}
