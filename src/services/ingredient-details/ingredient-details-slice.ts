import { createSlice } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@services/store.ts';
import type { TIngredient } from '@utils/types.ts';

export type TIngredientDetailsState = {
  ingredient: TIngredient | null;
};

const initialState: TIngredientDetailsState = {
  ingredient: null,
};

export const ingredientDetailsSlice = createSlice({
  name: 'ingredientDetails',
  initialState,
  reducers: {
    setSelectedIngredient: (state, action: PayloadAction<TIngredient>) => {
      state.ingredient = action.payload;
    },
    clearSelectedIngredient: (state) => {
      state.ingredient = null;
    },
  },
});

export const { setSelectedIngredient, clearSelectedIngredient } =
  ingredientDetailsSlice.actions;

export const selectSelectedIngredient = (state: RootState): TIngredient | null =>
  state.ingredientDetails.ingredient;
