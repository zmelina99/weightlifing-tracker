import styles from "./bestLiftCard.module.scss";
import { trendingUpOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

interface BestLiftCardProps {
  exercise: string;
  weight: string;
  date: string;
}

export const BestLiftCard = ({ exercise, weight, date }: BestLiftCardProps) => {
  const { BestLiftCard, BestLiftCard__Icon, BestLiftCard__Exercise, BestLiftCard__Weight, BestLiftCard__Date } = styles;
  
  return (
    <div className={BestLiftCard}>
      <IonIcon icon={trendingUpOutline} className={BestLiftCard__Icon} />
      <div className={BestLiftCard__Exercise}>{exercise}</div>
      <div className={BestLiftCard__Weight}>{weight}</div>
      <div className={BestLiftCard__Date}>{date}</div>
    </div>
  );
};

export default BestLiftCard;
