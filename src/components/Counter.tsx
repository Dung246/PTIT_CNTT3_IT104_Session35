import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { increase, decrease, reset } from '../features/counter/counterSlice';

const Counter: React.FC = () => {
  const count = useAppSelector((state:any) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Counter: {count}</h1>
      <button onClick={() => dispatch(increase())}>Tăng</button>
      <button onClick={() => dispatch(decrease())}>Giảm</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
};

export default Counter;