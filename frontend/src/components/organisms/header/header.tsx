import React, { useState } from "react";
import styles from "./header.module.scss";
import { IonButton } from "@ionic/react";
import NewSessionModal, { NewSessionData } from "../newSessionModal/newSessionModal";

export const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { Header, Header__Logo } = styles;

  const handleNewSession = (data: NewSessionData) => {
    // TODO: Handle saving the session (e.g., API call, state management)
    console.log("New session data:", data);
    // You can add navigation to feed or show success message here
  };

  return (
    <>
      <div className={Header}>
        <h1 className={Header__Logo}>IronLog</h1>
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
