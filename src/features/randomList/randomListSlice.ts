import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
interface RandomListState {
  numbers: number[];
}

const initialState: RandomListState = {
  numbers: [],
};

const getRandomList = (length: number = 5, max: number = 100): number[] => {
  return Array.from({ length }, () => Math.floor(Math.random() * max));
};

const randomListSlice = createSlice({
  name: 'randomList',
  initialState,
  reducers: {
    generateList: (state, action: PayloadAction<{ length?: number; max?: number }>) => {
      const { length = 5, max = 100 } = action.payload;
      state.numbers = getRandomList(length, max);
    },
    clearList: (state) => {
      state.numbers = [];
    },
  },
});

export const { generateList, clearList } = randomListSlice.actions;
export default randomListSlice.reducer;
