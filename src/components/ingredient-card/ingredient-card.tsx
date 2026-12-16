import { Counter, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';

import type { TIngredient } from '@utils/types.ts';

import styles from './ingredient-card.module.css';

type TIngredientCardProps = {
  ingredient: TIngredient;
  count: number;
  onClick: (ingredient: TIngredient) => void;
};

export const IngredientCard = ({
  ingredient,
  count,
  onClick,
}: TIngredientCardProps): React.JSX.Element => (
  <li className={styles.card}>
    {count > 0 && <Counter count={count} extraClass={styles.counter} />}
    <button type="button" className={styles.button} onClick={() => onClick(ingredient)}>
      <img className={styles.image} src={ingredient.image} alt={ingredient.name} />
      <span className={`${styles.price} text text_type_digits-default`}>
        {ingredient.price}
        <CurrencyIcon type="primary" />
      </span>
      <span className={`${styles.name} text text_type_main-default`}>
        {ingredient.name}
      </span>
    </button>
  </li>
);
