import styles from "./personalRecordItem.module.scss";
import { trophyOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

interface PersonalRecordItemProps {
  exercise: string;
  weight: string;
  reps: number;
  date: string;
}

export const PersonalRecordItem = ({
  exercise,
  weight,
  reps,
  date,
}: PersonalRecordItemProps) => {
  const {
    PersonalRecordItem,
    PersonalRecordItem__Exercise,
    PersonalRecordItem__Exercise__Icon,
    PersonalRecordItem__Exercise__Name,
    PersonalRecordItem__Weight,
    PersonalRecordItem__Reps,
    PersonalRecordItem__Date,
  } = styles;

  return (
    <div className={PersonalRecordItem}>
      <div className={PersonalRecordItem__Exercise}>
        <IonIcon
          icon={trophyOutline}
          className={PersonalRecordItem__Exercise__Icon}
        />
        <span className={PersonalRecordItem__Exercise__Name}>{exercise}</span>
      </div>
      <div>
        <div className={PersonalRecordItem__Weight}>{weight}</div>
        <div className={PersonalRecordItem__Reps}>{reps} rep</div>
      </div>
      <div className={PersonalRecordItem__Date}>{date}</div>
    </div>
  );
};

export default PersonalRecordItem;
