import React from "react";
import TrainingSessionCard from "../components/molecules/trainingSessionCard/trainingSessionCard";
import styles from "./Feed.module.scss";

const trainingSessions = [
  {
    title: "Upper Body Power",
    date: "Dec 18",
    duration: "85 min",
    totalWeight: "12,450 lbs",
    isPR: true,
    exercises: [
      { name: "Bench Press", weight: 315, reps: 5 },
      { name: "Overhead Press", weight: 185, reps: 4 },
      { name: "Barbell Row", weight: 275, reps: 4 },
    ],
  },
  {
    title: "Deadlift Day",
    date: "Dec 16",
    duration: "75 min",
    totalWeight: "15,680 lbs",
    exercises: [
      { name: "Deadlift", weight: 495, reps: 5 },
      { name: "Romanian Deadlift", weight: 315, reps: 3 },
      { name: "Lat Pulldown", weight: 200, reps: 4 },
    ],
  },
  {
    title: "Squat & Accessories",
    date: "Dec 14",
    duration: "90 min",
    totalWeight: "18,230 lbs",
    exercises: [
      { name: "Back Squat", weight: 405, reps: 5 },
      { name: "Front Squat", weight: 275, reps: 4 },
      { name: "Leg Press", weight: 540, reps: 3 },
    ],
  },
];

const Feed: React.FC = () => {
  const { Feed, Feed__Title, Feed__Subtitle } = styles;

  return (
    <div className={Feed}>
      <h1 className={Feed__Title}>Activity Feed</h1>
      <p className={Feed__Subtitle}>Your recent training sessions</p>
      {trainingSessions.map((session, index) => (
        <TrainingSessionCard
          key={index}
          title={session.title}
          date={session.date}
          duration={session.duration}
          totalWeight={session.totalWeight}
          exercises={session.exercises}
          isPR={session.isPR}
        />
      ))}
    </div>
  );
};

export default Feed;
