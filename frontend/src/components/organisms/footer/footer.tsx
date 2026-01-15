import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./footer.module.scss";
import { homeOutline, statsChartOutline, personOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

export const Footer = () => {
  const location = useLocation();
  const { Footer, Footer__Nav, Footer__Nav__Item, Footer__Nav__Item__Active } = styles;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={Footer}>
      <nav className={Footer__Nav}>
        <Link
          to="/feed"
          className={`${Footer__Nav__Item} ${isActive("/feed") ? Footer__Nav__Item__Active : ""}`}
        >
          <IonIcon icon={homeOutline} />
          <span>Feed</span>
        </Link>
        <Link
          to="/stats"
          className={`${Footer__Nav__Item} ${isActive("/stats") ? Footer__Nav__Item__Active : ""}`}
        >
          <IonIcon icon={statsChartOutline} />
          <span>Stats</span>
        </Link>
        <Link
          to="/profile"
          className={`${Footer__Nav__Item} ${isActive("/profile") ? Footer__Nav__Item__Active : ""}`}
        >
          <IonIcon icon={personOutline} />
          <span>Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Footer;
