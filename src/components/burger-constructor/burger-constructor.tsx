import {
  Button,
  ConstructorElement,
  CurrencyIcon,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';

import type { TConstructorIngredient, TIngredient } from '@utils/types.ts';

import styles from './burger-constructor.module.css';

type TBurgerConstructorProps = {
  bun: TIngredient | null;
  fillings: TConstructorIngredient[];
  isSaving: boolean;
  onRemoveFilling: (id: string) => void;
  onOrderClick: () => void;
};

export const BurgerConstructor = ({
  bun,
  fillings,
  isSaving,
  onRemoveFilling,
  onOrderClick,
}: TBurgerConstructorProps): React.JSX.Element => {
  const totalPrice =
    (bun ? bun.price * 2 : 0) +
    fillings.reduce((sum, { ingredient }) => sum + ingredient.price, 0);

  return (
    <section className={styles.burger_constructor}>
      <div className={styles.content}>
        {bun && (
          <ConstructorElement
            type="top"
            isLocked
            text={`${bun.name} (верх)`}
            thumbnail={bun.image}
            price={bun.price}
            extraClass={`${styles.locked} ml-8`}
          />
        )}

        <ul className={`${styles.fillings} custom-scroll`}>
          {fillings.map(({ id, ingredient }) => (
            <li key={id} className={styles.filling}>
              <DragIcon type="primary" />
              <ConstructorElement
                text={ingredient.name}
                thumbnail={ingredient.image}
                price={ingredient.price}
                handleClose={() => onRemoveFilling(id)}
              />
            </li>
          ))}
        </ul>

        {bun && (
          <ConstructorElement
            type="bottom"
            isLocked
            text={`${bun.name} (низ)`}
            thumbnail={bun.image}
            price={bun.price}
            extraClass={`${styles.locked} ml-8`}
          />
        )}
      </div>

      <div className={`${styles.footer} mt-10`}>
        <p className={`${styles.total} text text_type_digits-medium`}>
          {totalPrice}
          <CurrencyIcon type="primary" className={styles.total_icon} />
        </p>
        <Button
          htmlType="button"
          type="primary"
          size="large"
          disabled={isSaving}
          onClick={onOrderClick}
        >
          Оформить заказ
        </Button>
      </div>
    </section>
  );
};
