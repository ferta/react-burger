import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useDispatch, useSelector } from 'react-redux';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details';
import { Modal } from '@components/modal/modal';
import { OrderDetails } from '@components/order-details/order-details';
import { useGetIngredientsQuery } from '@services/api.ts';
import {
  clearSelectedIngredient,
  selectSelectedIngredient,
} from '@services/ingredient-details/ingredient-details-slice.ts';
import { clearOrder, selectOrder } from '@services/order/order-slice.ts';
import { getRequestErrorMessage } from '@utils/errors.ts';

import styles from './app.module.css';

export const App = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { isLoading, error } = useGetIngredientsQuery();
  const selectedIngredient = useSelector(selectSelectedIngredient);
  const order = useSelector(selectOrder);

  const handleCloseIngredientModal = (): void => {
    dispatch(clearSelectedIngredient());
  };

  const handleCloseOrderModal = (): void => {
    dispatch(clearOrder());
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className={styles.app}>
        <AppHeader />
        <div className={styles.title}>
          <h1 className="text text_type_main-large mt-10 mb-5 pl-5">Соберите бургер</h1>
        </div>
        <main className={`${styles.main} pl-5 pr-5`}>
          {isLoading && <Preloader />}
          {!isLoading && error && (
            <p className={`${styles.error} text text_type_main-medium`}>
              {getRequestErrorMessage(
                error,
                'Не удалось загрузить ингредиенты. Попробуйте обновить страницу.'
              )}
            </p>
          )}
          {!isLoading && !error && (
            <>
              <BurgerIngredients />
              <BurgerConstructor />
            </>
          )}
        </main>

        {selectedIngredient && (
          <Modal title="Детали ингредиента" onClose={handleCloseIngredientModal}>
            <IngredientDetails ingredient={selectedIngredient} />
          </Modal>
        )}

        {order && (
          <Modal onClose={handleCloseOrderModal}>
            <OrderDetails orderNumber={order.number} />
          </Modal>
        )}
      </div>
    </DndProvider>
  );
};

export default App;
