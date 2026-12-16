import type { TIngredient } from '@utils/types.ts';

import styles from './ingredient-details.module.css';

type TNutrient = {
  key: 'calories' | 'proteins' | 'fat' | 'carbohydrates';
  title: string;
};

const NUTRIENTS: TNutrient[] = [
  { key: 'calories', title: 'Калории, ккал' },
  { key: 'proteins', title: 'Белки, г' },
  { key: 'fat', title: 'Жиры, г' },
  { key: 'carbohydrates', title: 'Углеводы, г' },
];

type TIngredientDetailsProps = {
  ingredient: TIngredient;
};

export const IngredientDetails = ({
  ingredient,
}: TIngredientDetailsProps): React.JSX.Element => (
  <div className={styles.ingredient_details}>
    <img className={styles.image} src={ingredient.image_large} alt={ingredient.name} />
    <p className="text text_type_main-medium mt-4">{ingredient.name}</p>
    <ul className={styles.nutrients}>
      {NUTRIENTS.map(({ key, title }) => (
        <li key={key} className={styles.nutrient}>
          <span className="text text_type_main-default text_color_inactive">
            {title}
          </span>
          <span className="text text_type_digits-default text_color_inactive">
            {ingredient[key]}
          </span>
        </li>
      ))}
    </ul>
  </div>
);
