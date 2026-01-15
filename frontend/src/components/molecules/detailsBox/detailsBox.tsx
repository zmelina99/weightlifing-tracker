import styles from "./detailsBox.module.scss";
import Value from "../../atoms/value/value";
import { calendarOutline, personOutline } from "ionicons/icons";
import { IonIcon } from "@ionic/react";

const mockData = {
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

interface DetailsBoxProps {
  name?: string;
  joinDate?: string;
  level?: string;
  initials?: string;
  details?: Array<{ title: string; value: number | string }>;
}

export const DetailsBox = ({
  name = mockData.name,
  joinDate = mockData.joinDate,
  level = mockData.level,
  initials = mockData.initials,
  details = mockData.details,
}: DetailsBoxProps = {}) => {
  const {
    DetailsBox,
    DetailsBox__Avatar,
    DetailsBox__Avatar__Initials,
    DetailsBox__Content,
    DetailsBox__Content__Data,
    DetailsBox__Content__Data__Header,
    DetailsBox__Content__Data__Name,
    DetailsBox__Content__Data__JoinDate,
    DetailsBox__Content__Level,
    DetailsBox__Content__Data__Details,
  } = styles;
  return (
    <div className={DetailsBox}>
      <div className={DetailsBox__Content}>
        <div className={DetailsBox__Avatar}>
          <span className={DetailsBox__Avatar__Initials}>{initials}</span>
        </div>
        <div className={DetailsBox__Content__Data}>
          <div className={DetailsBox__Content__Data__Header}>
            <div>
              <h1 className={DetailsBox__Content__Data__Name}>{name}</h1>
              <h2 className={DetailsBox__Content__Data__JoinDate}>
                <IonIcon icon={calendarOutline} />
                Joined {joinDate}
              </h2>
            </div>
            <div className={DetailsBox__Content__Level}>
              <IonIcon icon={personOutline} />
              {level}
            </div>
          </div>
          <div className={DetailsBox__Content__Data__Details}>
            {details.map((detail) => (
              <div key={detail.title}>
                <Value title={detail.title} value={detail.value} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsBox;
