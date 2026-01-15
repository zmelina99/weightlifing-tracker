import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./header.module.scss";
import { IonButton } from "@ionic/react";
import { homeOutline, statsChartOutline, personOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";
import NewSessionModal, { NewSessionData } from "../newSessionModal/newSessionModal";

export const Header = () => {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { Header, Header__Logo, Header__Nav, Header__Nav__Item, Header__Nav__Item__Active } = styles;

  const isActive = (path: string) => location.pathname === path;

  const handleNewSession = (data: NewSessionData) => {
    // TODO: Handle saving the session (e.g., API call, state management)
    console.log("New session data:", data);
    // You can add navigation to feed or show success message here
  };

  return (
    <>
      <div className={Header}>
        <h1 className={Header__Logo}>IronLog</h1>
        <nav className={Header__Nav}>
          <Link
            to="/feed"
            className={`${Header__Nav__Item} ${isActive("/feed") ? Header__Nav__Item__Active : ""}`}
          >
            <IonIcon icon={homeOutline} />
            Feed
          </Link>
          <Link
            to="/stats"
            className={`${Header__Nav__Item} ${isActive("/stats") ? Header__Nav__Item__Active : ""}`}
          >
            <IonIcon icon={statsChartOutline} />
            Stats
          </Link>
          <Link
            to="/profile"
            className={`${Header__Nav__Item} ${isActive("/profile") ? Header__Nav__Item__Active : ""}`}
          >
            <IonIcon icon={personOutline} />
            Profile
          </Link>
        </nav>
        <IonButton onClick={() => setIsModalOpen(true)}>+ New Session</IonButton>
      </div>
      <NewSessionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleNewSession}
      />
    </>
  );
};

export default Header;
