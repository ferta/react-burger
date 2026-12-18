export type TIngredient = {
  _id: string;
  name: string;
  type: string;
  proteins: number;
  fat: number;
  carbohydrates: number;
  calories: number;
  price: number;
  image: string;
  image_large: string;
  image_mobile: string;
  __v: number;
};

export type TIngredientsResponse = {
  success: boolean;
  data: TIngredient[];
};

export type TConstructorIngredient = TIngredient & {
  id: string;
};

export type TOrder = {
  number: number;
};

export type TOrderResponse = {
  name: string;
  order: TOrder;
  success: boolean;
};

export type TIngredientDragItem = {
  ingredient: TIngredient;
};

export type TConstructorDragItem = {
  index: number;
};
