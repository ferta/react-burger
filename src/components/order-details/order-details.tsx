import { CheckMarkIcon } from '@krgaa/react-developer-burger-ui-components';

import styles from './order-details.module.css';

type TOrderDetailsProps = {
  orderNumber: string;
};

export const OrderDetails = ({ orderNumber }: TOrderDetailsProps): React.JSX.Element => (
  <div className={styles.order_details}>
    <p className={`${styles.number} text text_type_digits-large`}>{orderNumber}</p>
    <p className="text text_type_main-medium mt-8">идентификатор заказа</p>
    <div className={styles.check}>
      <CheckMarkIcon type="primary" className={styles.check_icon} />
    </div>
    <p className="text text_type_main-default mt-15">Ваш заказ начали готовить</p>
    <p className="text text_type_main-default text_color_inactive mt-2">
      Дождитесь готовности на орбитальной станции
    </p>
  </div>
);
