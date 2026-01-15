import React from "react";
import styles from "./Stats.module.scss";
import PersonalRecordItem from "../components/molecules/personalRecordItem/personalRecordItem";
import BarChart, { BarChartDataPoint } from "../components/molecules/barChart/barChart";
import LineChart, { LineChartSeries } from "../components/molecules/lineChart/lineChart";
import TrainingStats from "../components/molecules/trainingStats/trainingStats";
import { trophyOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

const personalRecords = [
  {
    exercise: "Squat",
    weight: "405 lbs",
    reps: 1,
    date: "Dec 14",
  },
  {
    exercise: "Bench Press",
    weight: "315 lbs",
    reps: 1,
    date: "Dec 18",
  },
  {
    exercise: "Deadlift",
    weight: "495 lbs",
    reps: 1,
    date: "Dec 16",
  },
  {
    exercise: "Overhead Press",
    weight: "185 lbs",
    reps: 1,
    date: "Dec 18",
  },
  {
    exercise: "Barbell Row",
    weight: "275 lbs",
    reps: 1,
    date: "Dec 18",
  },
];

const weeklyVolumeData: BarChartDataPoint[] = [
  { x: "Dec 4", y: 12000 },
  { x: "Dec 7", y: 14500 },
  { x: "Dec 9", y: 13200 },
  { x: "Dec 12", y: 18230 },
  { x: "Dec 14", y: 16800 },
  { x: "Dec 16", y: 15680 },
  { x: "Dec 18", y: 12450 },
];

const liftProgressData: LineChartSeries[] = [
  {
    name: "Squat",
    color: "#1e40af",
    data: [
      { date: new Date(2024, 9, 1), value: 350 },
      { date: new Date(2024, 10, 1), value: 375 },
      { date: new Date(2024, 11, 1), value: 405 },
    ],
  },
  {
    name: "Bench",
    color: "#3b82f6",
    data: [
      { date: new Date(2024, 9, 1), value: 275 },
      { date: new Date(2024, 10, 1), value: 295 },
      { date: new Date(2024, 11, 1), value: 315 },
    ],
  },
  {
    name: "Deadlift",
    color: "#2563eb",
    data: [
      { date: new Date(2024, 9, 1), value: 425 },
      { date: new Date(2024, 10, 1), value: 455 },
      { date: new Date(2024, 11, 1), value: 495 },
    ],
  },
];

const trainingStats = [
  { label: "Sessions", value: 12 },
  { label: "Total Volume", value: "186k lbs" },
  { label: "Total Sets", value: 156 },
  { label: "Avg Duration", value: "82 min" },
];

const Stats: React.FC = () => {
  const {
    Stats,
    Stats__Title,
    Stats__Subtitle,
    Stats__Section,
    Stats__Section__Title,
    Stats__Charts,
  } = styles;

  return (
    <div className={Stats}>
      <h1 className={Stats__Title}>Stats & Progress</h1>
      <p className={Stats__Subtitle}>Track your strength journey</p>

      <div className={Stats__Section}>
        <h2 className={Stats__Section__Title}>
          <IonIcon icon={trophyOutline} />
          Personal Records
        </h2>
        {personalRecords.map((record, index) => (
          <PersonalRecordItem
            key={index}
            exercise={record.exercise}
            weight={record.weight}
            reps={record.reps}
            date={record.date}
          />
        ))}
      </div>

      <div className={Stats__Charts}>
        <BarChart
          data={weeklyVolumeData}
          width={500}
          height={300}
          title="Weekly Volume"
          subtitle="Total weight lifted per session."
          yAxisFormat={(value) => `${(value / 1000).toFixed(1)}k`}
        />
        <LineChart
          data={liftProgressData}
          width={500}
          height={300}
          title="Lift Progress"
          subtitle="1RM over time."
        />
      </div>

      <div className={Stats__Section}>
        <TrainingStats stats={trainingStats} />
      </div>
    </div>
  );
};

export default Stats;
