import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useOptimistic, useState, useTransition } from 'react';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details';
import { Modal } from '@components/modal/modal';
import { OrderDetails } from '@components/order-details/order-details';
import { saveOrderDraft } from '@utils/api.ts';
import { INGREDIENTS_URL, TEST_ORDER_NUMBER } from '@utils/consts.ts';

import type {
  TConstructorIngredient,
  TIngredient,
  TIngredientsResponse,
} from '@utils/types.ts';

import styles from './app.module.css';

// Заказ пока нельзя собрать вручную, поэтому наполняем конструктор первыми ингредиентами из API.
const FILLINGS_IN_CONSTRUCTOR = 5;

let nextFillingId = 0;

const createFilling = (ingredient: TIngredient): TConstructorIngredient => {
  nextFillingId += 1;

  return { id: `${ingredient._id}-${nextFillingId}`, ingredient };
};

export const App = (): React.JSX.Element => {
  const [ingredients, setIngredients] = useState<TIngredient[]>([]);
  const [fillings, setFillings] = useState<TConstructorIngredient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<TIngredient | null>(null);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);

  // useOptimistic показывает удаление сразу, не дожидаясь «сервера»,
  // а если запрос упадёт — сам откатит изменение.
  const [optimisticFillings, removeOptimisticFilling] = useOptimistic(
    fillings,
    (state, id: string) => state.filter((item) => item.id !== id)
  );
  const [isSaving, startSaving] = useTransition();

  useEffect(() => {
    const controller = new AbortController();

    const loadIngredients = async (): Promise<void> => {
      try {
        const response = await fetch(INGREDIENTS_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Ошибка запроса: ${response.status}`);
        }

        const data = (await response.json()) as TIngredientsResponse;

        if (!data.success) {
          throw new Error('Сервер вернул неуспешный ответ');
        }

        setIngredients(data.data);
        setFillings(
          data.data
            .filter((item) => item.type !== 'bun')
            .slice(0, FILLINGS_IN_CONSTRUCTOR)
            .map(createFilling)
        );
      } catch {
        if (!controller.signal.aborted) {
          setError('Не удалось загрузить ингредиенты. Попробуйте обновить страницу.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadIngredients();

    return (): void => controller.abort();
  }, []);

  const bun = ingredients.find((item) => item.type === 'bun') ?? null;

  const counts: Record<string, number> = {};

  if (bun) {
    counts[bun._id] = 2;
  }

  optimisticFillings.forEach(({ ingredient: { _id } }) => {
    counts[_id] = (counts[_id] ?? 0) + 1;
  });

  const handleIngredientClick = (ingredient: TIngredient): void => {
    setSelectedIngredient(ingredient);
  };

  const handleRemoveFilling = (id: string): void => {
    startSaving(async () => {
      removeOptimisticFilling(id);

      try {
        await saveOrderDraft();
        setFillings((items) => items.filter((item) => item.id !== id));
      } catch {
        // При ошибке оптимистичное состояние откатится само.
      }
    });
  };

  const handleOrderClick = (): void => {
    setIsOrderDetailsOpen(true);
  };

  return (
    <div className={styles.app}>
      <AppHeader />
      <div className={styles.title}>
        <h1 className="text text_type_main-large mt-10 mb-5 pl-5">Соберите бургер</h1>
      </div>
      <main className={`${styles.main} pl-5 pr-5`}>
        {isLoading && <Preloader />}
        {!isLoading && error && (
          <p className={`${styles.error} text text_type_main-medium`}>{error}</p>
        )}
        {!isLoading && !error && (
          <>
            <BurgerIngredients
              ingredients={ingredients}
              counts={counts}
              onIngredientClick={handleIngredientClick}
            />
            <BurgerConstructor
              bun={bun}
              fillings={optimisticFillings}
              isSaving={isSaving}
              onRemoveFilling={handleRemoveFilling}
              onOrderClick={handleOrderClick}
            />
          </>
        )}
      </main>

      {selectedIngredient && (
        <Modal title="Детали ингредиента" onClose={() => setSelectedIngredient(null)}>
          <IngredientDetails ingredient={selectedIngredient} />
        </Modal>
      )}

      {isOrderDetailsOpen && (
        <Modal onClose={() => setIsOrderDetailsOpen(false)}>
          <OrderDetails orderNumber={TEST_ORDER_NUMBER} />
        </Modal>
      )}
    </div>
  );
};

export default App;
