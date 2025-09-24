import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { generateList, clearList } from '../features/randomList/randomListSlice';

const RandomList: React.FC = () => {
  const dispatch = useAppDispatch();
  const numbers = useAppSelector((state) => state.randomList.numbers);

  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <h2>Danh sách số ngẫu nhiên</h2>
      <button onClick={() => dispatch(generateList({ length: 5, max: 50 }))}>
        Tạo danh sách mới
      </button>
      <button onClick={() => dispatch(clearList())} style={{ marginLeft: '10px' }}>
        Xóa danh sách
      </button>

      {numbers.length > 0 ? (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {numbers.map((num, index) => (
            <li key={index}>Số {index + 1}: {num}</li>
          ))}
        </ul>
      ) : (
        <p>Chưa có danh sách nào.</p>
      )}
    </div>
  );
};

export default RandomList;
