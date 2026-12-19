import { createSlice } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@services/store.ts';
import type { TOrder } from '@utils/types.ts';

export type TOrderState = {
  order: TOrder | null;
};

const initialState: TOrderState = {
  order: null,
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setOrder: (state, action: PayloadAction<TOrder>) => {
      state.order = action.payload;
    },
    clearOrder: (state) => {
      state.order = null;
    },
  },
});

export const { setOrder, clearOrder } = orderSlice.actions;

export const selectOrder = (state: RootState): TOrder | null => state.order.order;
