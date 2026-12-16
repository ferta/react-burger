import { Input, Tab } from '@krgaa/react-developer-burger-ui-components';
import { useDeferredValue, useMemo, useRef, useState } from 'react';

import { IngredientCard } from '@components/ingredient-card/ingredient-card';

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

const getSectionId = (type: string): string => `ingredients-${type}`;

type TBurgerIngredientsProps = {
  ingredients: TIngredient[];
  counts: Record<string, number>;
  onIngredientClick: (ingredient: TIngredient) => void;
};

export const BurgerIngredients = ({
  ingredients,
  counts,
  onIngredientClick,
}: TBurgerIngredientsProps): React.JSX.Element => {
  const [activeTab, setActiveTab] = useState(INGREDIENT_SECTIONS[0].type);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const listRef = useRef<HTMLDivElement>(null);

  // useMemo: фильтруем и группируем список один раз на изменение данных или запроса,
  // а не на каждый рендер (в том числе при открытии модалки и обновлении счётчиков).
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

    document.getElementById(getSectionId(type))?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleListScroll = (): void => {
    const list = listRef.current;

    if (!list) {
      return;
    }

    const isScrolledToBottom =
      list.scrollTop + list.clientHeight >= list.scrollHeight - 1;

    if (isScrolledToBottom) {
      setActiveTab(INGREDIENT_SECTIONS[INGREDIENT_SECTIONS.length - 1].type);

      return;
    }

    const listTop = list.getBoundingClientRect().top;
    let currentTab = INGREDIENT_SECTIONS[0].type;

    INGREDIENT_SECTIONS.forEach(({ type }) => {
      const section = document.getElementById(getSectionId(type));

      if (section && section.getBoundingClientRect().top - listTop <= 1) {
        currentTab = type;
      }
    });

    setActiveTab(currentTab);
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
          <section key={type} id={getSectionId(type)} className={styles.section}>
            <h2 className="text text_type_main-medium mb-6">{title}</h2>
            <ul className={styles.cards}>
              {sectionIngredients.map((ingredient) => (
                <IngredientCard
                  key={ingredient._id}
                  ingredient={ingredient}
                  count={counts[ingredient._id] ?? 0}
                  onClick={onIngredientClick}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
};
