import { Counter, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { useDrag } from 'react-dnd';

import { DRAG_TYPES } from '@utils/consts.ts';

import type { TIngredient, TIngredientDragItem } from '@utils/types.ts';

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
}: TIngredientCardProps): React.JSX.Element => {
  const [{ isDragging }, dragRef] = useDrag<
    TIngredientDragItem,
    void,
    { isDragging: boolean }
  >({
    type: DRAG_TYPES.ingredient,
    item: { ingredient },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  return (
    <li
      ref={(node) => {
        dragRef(node);
      }}
      className={`${styles.card} ${isDragging ? styles.card_dragging : ''}`}
    >
      {count > 0 && <Counter count={count} extraClass={styles.counter} />}
      <button
        type="button"
        className={styles.button}
        onClick={() => onClick(ingredient)}
      >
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
};
