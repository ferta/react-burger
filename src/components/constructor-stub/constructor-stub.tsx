import { useDrop } from 'react-dnd';
import { useDispatch } from 'react-redux';

import {
  addBun,
  addIngredient,
} from '@services/burger-constructor/burger-constructor-slice.ts';
import { DRAG_TYPES } from '@utils/consts.ts';

import type { TIngredientDragItem } from '@utils/types.ts';

import styles from './constructor-stub.module.css';

type TConstructorStubProps = {
  type: 'bun' | 'filling';
  position?: 'top' | 'bottom';
};

export const ConstructorStub = ({
  type,
  position = 'top',
}: TConstructorStubProps): React.JSX.Element => {
  const dispatch = useDispatch();
  const [{ isOver }, dropRef] = useDrop<TIngredientDragItem, void, { isOver: boolean }>({
    accept: DRAG_TYPES.ingredient,
    canDrop: (item) => {
      const isBun = item.ingredient.type === 'bun';

      return type === 'bun' ? isBun : !isBun;
    },
    drop: (item) => {
      if (type === 'bun') {
        dispatch(addBun(item.ingredient));
      } else {
        dispatch(addIngredient(item.ingredient));
      }
    },
    collect: (monitor) => ({ isOver: monitor.canDrop() && monitor.isOver() }),
  });

  const positionClass = position === 'top' ? styles.bun_top : styles.bun_bottom;
  const stubClassName = [
    styles.stub,
    type === 'bun' ? positionClass : styles.filling,
    isOver ? styles.stub_active : '',
  ].join(' ');

  return (
    <div
      ref={(node) => {
        dropRef(node);
      }}
      className={stubClassName}
    >
      <p className="text text_type_main-default">
        {type === 'bun' ? 'Выберите булки' : 'Начните собирать бургер'}
      </p>
    </div>
  );
};
