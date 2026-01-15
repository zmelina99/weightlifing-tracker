import styles from "./trainingStats.module.scss";
import Value from "../../atoms/value/value";

interface Stat {
  label: string;
  value: string | number;
}

interface TrainingStatsProps {
  stats: Stat[];
}

export const TrainingStats = ({ stats }: TrainingStatsProps) => {
  const { TrainingStats, TrainingStats__Title, TrainingStats__Grid } = styles;

  return (
    <div className={TrainingStats}>
      <h2 className={TrainingStats__Title}>Training Stats (Last 30 Days)</h2>
      <div className={TrainingStats__Grid}>
        {stats.map((stat, index) => (
          <Value key={index} title={stat.label} value={stat.value} />
        ))}
      </div>
    </div>
  );
};

export default TrainingStats;
