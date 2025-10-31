// src/App.js
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, incrementByAmount } from './features/counterSlice';
import './App.css';

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState('');

  return (
    <div className="container">
      <h1 className="title">Redux Counter App</h1>

      <div className="counter-box">
        <p className="count-display">Count: {count}</p>

        <div className="button-group">
          <button className="btn increment" onClick={() => dispatch(increment())}>
            +
          </button>
          <button className="btn decrement" onClick={() => dispatch(decrement())}>
            -
          </button>
          <button className="btn reset" onClick={() => dispatch(reset())}>
            Reset
          </button>
        </div>

        <div className="custom-increment">
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button
            className="btn add-amount"
            onClick={() => {
              if (amount) dispatch(incrementByAmount(Number(amount)));
              setAmount('');
            }}
          >
            Add Amount
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
