// Заглушка вместо будущего запроса на сохранение заказа (POST /api/orders).
// Нужна, чтобы показать оптимистичное обновление: интерфейс не ждёт ответа сервера.
const SAVE_ORDER_DRAFT_DELAY = 600;

export const saveOrderDraft = (): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, SAVE_ORDER_DRAFT_DELAY);
  });
