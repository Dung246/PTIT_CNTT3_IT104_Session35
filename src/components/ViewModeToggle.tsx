import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleViewMode } from '../features/viewMode/ViewMode';

const ViewModeToggle: React.FC = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.viewMode.mode);

  return (
    <div style={{ textAlign: 'center', marginBottom: 20 }}>
      <button onClick={() => dispatch(toggleViewMode())}>
        {mode === 'list' ? 'Grid mode' : 'List mode'}
      </button>
    </div>
  );
};

export default ViewModeToggle;
