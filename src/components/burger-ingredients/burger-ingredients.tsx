import { Input, Tab } from '@krgaa/react-developer-burger-ui-components';
import { useDeferredValue, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { IngredientCard } from '@components/ingredient-card/ingredient-card';
import { useGetIngredientsQuery } from '@services/api.ts';
import { selectConstructorCounts } from '@services/burger-constructor/burger-constructor-slice.ts';
import { setSelectedIngredient } from '@services/ingredient-details/ingredient-details-slice.ts';

import type { TIngredient } from '@utils/types.ts';

import styles from './burger-ingredients.module.css';

type TIngredientSection = {
  type: string;
  title: string;
};

type TIngredientSectionWithItems = TIngredientSection & {
  ingredients: TIngredient[];
};

const INGREDIENT_SECTIONS: TIngredientSection[] = [
  { type: 'bun', title: 'Булки' },
  { type: 'sauce', title: 'Соусы' },
  { type: 'main', title: 'Начинки' },
];

export const BurgerIngredients = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { data: ingredients = [] } = useGetIngredientsQuery();
  const counts = useSelector(selectConstructorCounts);

  const [activeTab, setActiveTab] = useState(INGREDIENT_SECTIONS[0].type);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const listRef = useRef<HTMLDivElement>(null);
  const headingRefs = useRef<Record<string, HTMLHeadingElement | null>>({});

  const sections = useMemo<TIngredientSectionWithItems[]>(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    return INGREDIENT_SECTIONS.map(({ type, title }) => ({
      type,
      title,
      ingredients: ingredients.filter(
        (ingredient) =>
          ingredient.type === type &&
          ingredient.name.toLowerCase().includes(normalizedQuery)
      ),
    })).filter((section) => section.ingredients.length > 0);
  }, [ingredients, deferredQuery]);

  const isSearchPending = query !== deferredQuery;

  const handleTabClick = (type: string): void => {
    setActiveTab(type);
    headingRefs.current[type]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleListScroll = (): void => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    const listTop = list.getBoundingClientRect().top;
    let closestTab = activeTab;
    let minDistance = Number.POSITIVE_INFINITY;

    sections.forEach(({ type }) => {
      const heading = headingRefs.current[type];

      if (!heading) {
        return;
      }

      const distance = Math.abs(heading.getBoundingClientRect().top - listTop);

      if (distance < minDistance) {
        minDistance = distance;
        closestTab = type;
      }
    });

    setActiveTab(closestTab);
  };

  const handleIngredientClick = (ingredient: TIngredient): void => {
    dispatch(setSelectedIngredient(ingredient));
  };

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          {INGREDIENT_SECTIONS.map(({ type, title }) => (
            <li key={type} className={styles.menu_item}>
              <Tab value={type} active={activeTab === type} onClick={handleTabClick}>
                {title}
              </Tab>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.search}>
        <Input
          type="text"
          placeholder="Найти ингредиент"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div
        ref={listRef}
        className={`${styles.list} custom-scroll ${
          isSearchPending ? styles.list_pending : ''
        }`}
        onScroll={handleListScroll}
      >
        {sections.length === 0 && (
          <p
            className={`${styles.empty} text text_type_main-default text_color_inactive`}
          >
            Ничего не найдено
          </p>
        )}

        {sections.map(({ type, title, ingredients: sectionIngredients }) => (
          <section key={type} className={styles.section}>
            <h2
              ref={(node) => {
                headingRefs.current[type] = node;
              }}
              className="text text_type_main-medium mb-6"
            >
              {title}
            </h2>
            <ul className={styles.cards}>
              {sectionIngredients.map((ingredient) => (
                <IngredientCard
                  key={ingredient._id}
                  ingredient={ingredient}
                  count={counts[ingredient._id] ?? 0}
                  onClick={handleIngredientClick}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
};
