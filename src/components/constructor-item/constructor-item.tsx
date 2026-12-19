import {
  ConstructorElement,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { useDrag, useDrop } from 'react-dnd';
import { useDispatch } from 'react-redux';

import {
  moveIngredient,
  removeIngredient,
} from '@services/burger-constructor/burger-constructor-slice.ts';
import { DRAG_TYPES } from '@utils/consts.ts';

import type { TConstructorDragItem, TConstructorIngredient } from '@utils/types.ts';

import styles from './constructor-item.module.css';

type TConstructorItemProps = {
  ingredient: TConstructorIngredient;
  index: number;
};

export const ConstructorItem = ({
  ingredient,
  index,
}: TConstructorItemProps): React.JSX.Element => {
  const dispatch = useDispatch();
  const [{ isDragging }, dragRef] = useDrag<
    TConstructorDragItem,
    void,
    { isDragging: boolean }
  >({
    type: DRAG_TYPES.constructorIngredient,
    item: { index },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });
  const [{ isOver }, dropRef] = useDrop<TConstructorDragItem, void, { isOver: boolean }>(
    {
      accept: DRAG_TYPES.constructorIngredient,
      drop: (item) => {
        if (item.index !== index) {
          dispatch(moveIngredient({ fromIndex: item.index, toIndex: index }));
        }
      },
      collect: (monitor) => ({
        isOver: monitor.canDrop() && monitor.isOver({ shallow: true }),
      }),
    }
  );

  const handleRemove = (): void => {
    dispatch(removeIngredient(ingredient.id));
  };

  return (
    <li
      ref={(node) => {
        dragRef(node);
        dropRef(node);
      }}
      className={`${styles.item} ${isDragging ? styles.item_dragging : ''} ${
        isOver ? styles.item_over : ''
      }`}
    >
      <DragIcon type="primary" />
      <ConstructorElement
        text={ingredient.name}
        thumbnail={ingredient.image}
        price={ingredient.price}
        handleClose={handleRemove}
      />
    </li>
  );
};
