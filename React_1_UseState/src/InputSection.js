import React from 'react';
import { useState } from 'react';

const InputSection = ({ count, setCount }) => {
  function handleCount(e) {
    setCount(e.target.value);
  }
  const [inputValue, setInputValue] = useState(0);
  return (
    <>
      <div className="inputSection">
        <input
          type="number"
          style={{ backgroundColor: 'gray', margin: '4.5px' }}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          onClick={() => {
            setCount(Number(inputValue));
          }}
        >
          Set
        </button>
      </div>
    </>
  );
};

export default InputSection;
