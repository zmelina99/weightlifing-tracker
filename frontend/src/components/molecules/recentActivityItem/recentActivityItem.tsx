import styles from "./recentActivityItem.module.scss";

interface RecentActivityItemProps {
  workoutName: string;
  date: string;
  exerciseCount: number;
  totalWeight: string;
}

export const RecentActivityItem = ({
  workoutName,
  date,
  exerciseCount,
  totalWeight,
}: RecentActivityItemProps) => {
  const {
    RecentActivityItem,
    RecentActivityItem__Left,
    RecentActivityItem__Name,
    RecentActivityItem__Date,
    RecentActivityItem__Right,
    RecentActivityItem__Stats,
  } = styles;

  return (
    <div className={RecentActivityItem}>
      <div className={RecentActivityItem__Left}>
        <div className={RecentActivityItem__Name}>{workoutName}</div>
        <div className={RecentActivityItem__Date}>{date}</div>
      </div>
      <div className={RecentActivityItem__Right}>
        <div className={RecentActivityItem__Stats}>
          {exerciseCount} exercises
        </div>
        <div className={RecentActivityItem__Stats}>{totalWeight}</div>
      </div>
    </div>
  );
};

export default RecentActivityItem;
