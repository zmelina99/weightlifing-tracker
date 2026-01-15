import styles from "./trainingSessionCard.module.scss";
import { calendarOutline, arrowUpOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

interface Exercise {
  name: string;
  weight: number;
  reps: number;
}

interface TrainingSessionCardProps {
  title: string;
  date: string;
  duration: string;
  totalWeight: string;
  exercises: Exercise[];
  isPR?: boolean;
}

export const TrainingSessionCard = ({
  title,
  date,
  duration,
  totalWeight,
  exercises,
  isPR = false,
}: TrainingSessionCardProps) => {
  const {
    TrainingSessionCard,
    TrainingSessionCard__Header,
    TrainingSessionCard__Title,
    TrainingSessionCard__PR,
    TrainingSessionCard__Date,
    TrainingSessionCard__Stats,
    TrainingSessionCard__Exercises,
    TrainingSessionCard__Exercise,
    TrainingSessionCard__Exercise__Name,
    TrainingSessionCard__Exercise__Weight,
  } = styles;

  return (
    <div className={TrainingSessionCard}>
      <div className={TrainingSessionCard__Header}>
        <div>
          <div className={TrainingSessionCard__Title}>
            {title}
            {isPR && (
              <span className={TrainingSessionCard__PR}>
                <IonIcon icon={arrowUpOutline} />
                PR
              </span>
            )}
          </div>
          <div className={TrainingSessionCard__Date}>
            <IonIcon icon={calendarOutline} />
            {date}
          </div>
        </div>
        <div className={TrainingSessionCard__Stats}>
          <div>{duration}</div>
          <div>{totalWeight}</div>
        </div>
      </div>
      <div className={TrainingSessionCard__Exercises}>
        {exercises.map((exercise, index) => (
          <div key={index} className={TrainingSessionCard__Exercise}>
            <div className={TrainingSessionCard__Exercise__Name}>
              {exercise.name}
            </div>
            <div className={TrainingSessionCard__Exercise__Weight}>
              <strong>{exercise.weight}</strong> lbs x {exercise.reps}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainingSessionCard;
