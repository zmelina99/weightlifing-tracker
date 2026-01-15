import React from "react";
import DetailsBox from "../../molecules/detailsBox/detailsBox";
import BestLiftCard from "../../molecules/bestLiftCard/bestLiftCard";
import RecentActivityItem from "../../molecules/recentActivityItem/recentActivityItem";
import styles from "./profilePage.module.scss";
import { barbellOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

const profileData = {
  name: "John Doe",
  joinDate: "October 2024",
  level: "Advanced Lifter",
  initials: "JD",
  details: [
    {
      title: "Sessions",
      value: 67,
    },
    {
      title: "lbs Total",
      value: "892k",
    },
    {
      title: "PRs",
      value: 12,
    },
  ],
};

const bestLifts = [
  {
    exercise: "Deadlift",
    weight: "495 lbs",
    date: "Dec 16, 2025",
  },
  {
    exercise: "Squat",
    weight: "405 lbs",
    date: "Dec 14, 2025",
  },
  {
    exercise: "Bench Press",
    weight: "315 lbs",
    date: "Dec 18, 2025",
  },
];

const recentActivity = [
  {
    workoutName: "Upper Body Power",
    date: "Dec 18, 2025",
    exerciseCount: 3,
    totalWeight: "12,450 lbs",
  },
  {
    workoutName: "Deadlift Day",
    date: "Dec 16, 2025",
    exerciseCount: 3,
    totalWeight: "15,680 lbs",
  },
  {
    workoutName: "Squat & Accessories",
    date: "Dec 14, 2025",
    exerciseCount: 3,
    totalWeight: "18,230 lbs",
  },
  {
    workoutName: "Bench Volume Day",
    date: "Dec 12, 2025",
    exerciseCount: 3,
    totalWeight: "14,500 lbs",
  },
];

export const ProfilePage = () => {
  const {
    ProfilePage,
    ProfilePage__Section,
    ProfilePage__Section__Title,
    ProfilePage__BestLifts,
    ProfilePage__RecentActivity,
  } = styles;
  return (
    <div className={ProfilePage}>
      <DetailsBox
        name={profileData.name}
        joinDate={profileData.joinDate}
        level={profileData.level}
        initials={profileData.initials}
        details={profileData.details}
      />

      <div className={ProfilePage__Section}>
        <h2 className={ProfilePage__Section__Title}>
          <IonIcon icon={barbellOutline} />
          Best Lifts
        </h2>
        <div className={ProfilePage__BestLifts}>
          {bestLifts.map((lift, index) => (
            <BestLiftCard
              key={index}
              exercise={lift.exercise}
              weight={lift.weight}
              date={lift.date}
            />
          ))}
        </div>
      </div>

      <div className={ProfilePage__Section}>
        <h2 className={ProfilePage__Section__Title}>Recent Activity</h2>
        <div className={ProfilePage__RecentActivity}>
          {recentActivity.map((activity, index) => (
            <RecentActivityItem
              key={index}
              workoutName={activity.workoutName}
              date={activity.date}
              exerciseCount={activity.exerciseCount}
              totalWeight={activity.totalWeight}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
