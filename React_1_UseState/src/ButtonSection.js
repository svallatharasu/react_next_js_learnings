import React from 'react';
const ButtonSection = ({ count, setCount }) => {
  return (
    <>
      <div className="menuButtons">
        <button
          onClick={() => {
            setCount(count + 1);
          }}
        >
          Increase
        </button>
        <button
          onClick={() => {
            setCount(count - 1);
          }}
        >
          Decrease
        </button>
        <button
          onClick={() => {
            setCount(0);
          }}
        >
          Reset
        </button>
      </div>
    </>
  );
};

export default ButtonSection;
