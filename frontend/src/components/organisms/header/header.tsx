import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./header.module.scss";
import { IonButton } from "@ionic/react";
import { homeOutline, statsChartOutline, personOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

export const Header = () => {
  const location = useLocation();
  const { Header, Header__Logo, Header__Nav, Header__Nav__Item, Header__Nav__Item__Active } = styles;

  const isActive = (path: string) => location.pathname === path;

  return (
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
      <IonButton>+ New Session</IonButton>
    </div>
  );
};

export default Header;
