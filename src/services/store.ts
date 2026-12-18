import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { burgerApi } from '@services/api.ts';
import { burgerConstructorSlice } from '@services/burger-constructor/burger-constructor-slice.ts';
import { ingredientDetailsSlice } from '@services/ingredient-details/ingredient-details-slice.ts';
import { orderSlice } from '@services/order/order-slice.ts';

const rootReducer = combineSlices(
  burgerApi,
  burgerConstructorSlice,
  ingredientDetailsSlice,
  orderSlice
);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(burgerApi.middleware),
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
