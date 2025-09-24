import React from 'react';
import { useAppSelector } from '../app/hooks';
import './DisplayList.css'; 

const data = [1, 2, 3, 4];

const DisplayList: React.FC = () => {
  const mode = useAppSelector((state) => state.viewMode.mode);

  return (
    <div className={`container ${mode}`}>
      {data.map((item) => (
        <div className="item" key={item}>
          {item}
        </div>
      ))}
    </div>
  );
};

export default DisplayList;
