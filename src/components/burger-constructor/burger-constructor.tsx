import {
  Button,
  ConstructorElement,
  CurrencyIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { useDrop } from 'react-dnd';
import { useDispatch, useSelector } from 'react-redux';

import { ConstructorItem } from '@components/constructor-item/constructor-item';
import { ConstructorStub } from '@components/constructor-stub/constructor-stub';
import { useCreateOrderMutation } from '@services/api.ts';
import {
  addBun,
  addIngredient,
  clearConstructor,
  selectConstructorBun,
  selectConstructorIngredients,
  selectConstructorTotalPrice,
  selectOrderIngredientIds,
} from '@services/burger-constructor/burger-constructor-slice.ts';
import { setOrder } from '@services/order/order-slice.ts';
import { DRAG_TYPES } from '@utils/consts.ts';
import { getRequestErrorMessage } from '@utils/errors.ts';

import type { TIngredientDragItem } from '@utils/types.ts';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const bun = useSelector(selectConstructorBun);
  const ingredients = useSelector(selectConstructorIngredients);
  const totalPrice = useSelector(selectConstructorTotalPrice);
  const ingredientIds = useSelector(selectOrderIngredientIds);
  const [createOrder, { isLoading: isOrderLoading, error: orderError }] =
    useCreateOrderMutation();

  const [, dropRef] = useDrop<TIngredientDragItem>({
    accept: DRAG_TYPES.ingredient,
    drop: (item, monitor) => {
      if (monitor.didDrop()) {
        return;
      }

      if (item.ingredient.type === 'bun') {
        dispatch(addBun(item.ingredient));
      } else {
        dispatch(addIngredient(item.ingredient));
      }
    },
  });

  const handleOrderClick = (): void => {
    void createOrder({ ingredients: ingredientIds })
      .unwrap()
      .then((order) => {
        dispatch(setOrder(order));
        dispatch(clearConstructor());
      })
      .catch(() => {
        // Ошибка запроса уже сохранена в состоянии мутации и показывается ниже.
      });
  };

  const orderErrorMessage = orderError
    ? getRequestErrorMessage(
        orderError,
        'Не удалось оформить заказ. Попробуйте ещё раз.'
      )
    : null;

  return (
    <section className={styles.burger_constructor}>
      <div
        ref={(node) => {
          dropRef(node);
        }}
        className={styles.content}
      >
        {bun ? (
          <ConstructorElement
            type="top"
            isLocked
            text={`${bun.name} (верх)`}
            thumbnail={bun.image}
            price={bun.price}
            extraClass={`${styles.locked} ml-8`}
          />
        ) : (
          <ConstructorStub type="bun" position="top" />
        )}

        {ingredients.length > 0 ? (
          <ul className={`${styles.fillings} custom-scroll`}>
            {ingredients.map((ingredient, index) => (
              <ConstructorItem
                key={ingredient.id}
                ingredient={ingredient}
                index={index}
              />
            ))}
          </ul>
        ) : (
          <ConstructorStub type="filling" />
        )}

        {bun ? (
          <ConstructorElement
            type="bottom"
            isLocked
            text={`${bun.name} (низ)`}
            thumbnail={bun.image}
            price={bun.price}
            extraClass={`${styles.locked} ml-8`}
          />
        ) : (
          <ConstructorStub type="bun" position="bottom" />
        )}
      </div>

      {orderErrorMessage && (
        <p
          className={`${styles.order_error} text text_type_main-default text_color_error mt-4`}
        >
          {orderErrorMessage}
        </p>
      )}

      <div className={`${styles.footer} mt-10`}>
        <p className={`${styles.total} text text_type_digits-medium`}>
          {totalPrice}
          <CurrencyIcon type="primary" className={styles.total_icon} />
        </p>
        <Button
          htmlType="button"
          type="primary"
          size="large"
          disabled={!bun || isOrderLoading}
          onClick={handleOrderClick}
        >
          Оформить заказ
        </Button>
      </div>
    </section>
  );
};
