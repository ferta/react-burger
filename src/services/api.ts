import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_URL } from '@utils/consts.ts';

import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import type {
  TIngredient,
  TIngredientsResponse,
  TOrder,
  TOrderResponse,
} from '@utils/types.ts';

type TCreateOrderArg = {
  ingredients: string[];
};

const rawBaseQuery = fetchBaseQuery({ baseUrl: API_URL });

const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if ('data' in result) {
    const payload = result.data as { success?: boolean };

    if (payload?.success === false) {
      return {
        error: {
          status: 'CUSTOM_ERROR',
          error: 'Сервер вернул неуспешный ответ',
          data: payload,
        },
      };
    }
  }

  return result;
};

export const burgerApi = createApi({
  reducerPath: 'burgerApi',
  baseQuery,
  endpoints: (builder) => ({
    getIngredients: builder.query<TIngredient[], void>({
      query: () => 'ingredients',
      transformResponse: (response) => (response as TIngredientsResponse).data,
    }),
    createOrder: builder.mutation<TOrder, TCreateOrderArg>({
      query: (body) => ({
        url: 'orders',
        method: 'POST',
        body,
      }),
      transformResponse: (response) => (response as TOrderResponse).order,
    }),
  }),
});

export const { useGetIngredientsQuery, useCreateOrderMutation } = burgerApi;
