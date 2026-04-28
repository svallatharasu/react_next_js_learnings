import React from 'react';
import { useState } from 'react';
import './style.css';
import ButtonSection from './ButtonSection';
import InputSection from './InputSection';
export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="main">
      <h1>Counter</h1>
      <p>Count is {count}</p>
      <ButtonSection count={count} setCount={setCount} />
      <InputSection count={count} setCount={setCount} />
    </div>
  );
}
