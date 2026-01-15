import React, { useState } from "react";
import {
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonInput,
  IonList,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonRange,
} from "@ionic/react";
import { addOutline, trashOutline } from "ionicons/icons";
import Modal from "../../atoms/modal/modal";
import styles from "./newSessionModal.module.scss";

export type ExerciseType =
  | "snatch"
  | "clean"
  | "push-jerk"
  | "split-jerk"
  | "squat-jerk"
  | "clean-jerk"
  | "push-press";

export type VariationType =
  | "pause"
  | "hang"
  | "high-hang"
  | "pause-in-dip"
  | "pause-in-reception"
  | "none";

export type FeelingType = "happy" | "sad" | "angry" | "exhausted";

export interface Exercise {
  type: ExerciseType;
  variation: VariationType;
  sets: number;
  percentage: number;
}

export interface NewSessionData {
  title: string;
  duration: string;
  feeling: FeelingType | "";
  moodBefore: number;
  moodAfter: number;
  exercises: Exercise[];
  technicalComments: string;
}

const EXERCISE_OPTIONS: { value: ExerciseType; label: string }[] = [
  { value: "snatch", label: "Snatch" },
  { value: "clean", label: "Clean" },
  { value: "push-jerk", label: "Push Jerk" },
  { value: "split-jerk", label: "Split Jerk" },
  { value: "squat-jerk", label: "Squat Jerk" },
  { value: "clean-jerk", label: "Clean & Jerk" },
  { value: "push-press", label: "Push Press" },
];

const getVariationsForExercise = (exerciseType: ExerciseType): VariationType[] => {
  if (exerciseType === "snatch" || exerciseType === "clean") {
    return ["none", "pause", "hang", "high-hang"];
  }
  if (
    exerciseType === "push-jerk" ||
    exerciseType === "split-jerk" ||
    exerciseType === "squat-jerk" ||
    exerciseType === "clean-jerk"
  ) {
    return ["none", "pause-in-dip", "pause-in-reception"];
  }
  return ["none"];
};

const getVariationLabel = (variation: VariationType): string => {
  const labels: Record<VariationType, string> = {
    none: "None",
    pause: "Pause",
    hang: "Hang",
    "high-hang": "High Hang",
    "pause-in-dip": "Pause in Dip",
    "pause-in-reception": "Pause in Reception",
  };
  return labels[variation];
};

interface NewSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: NewSessionData) => void;
}

const FEELING_OPTIONS: { value: FeelingType; emoji: string; label: string }[] = [
  { value: "happy", emoji: "😊", label: "Happy" },
  { value: "sad", emoji: "😢", label: "Sad" },
  { value: "angry", emoji: "😠", label: "Angry" },
  { value: "exhausted", emoji: "😴", label: "Exhausted" },
];

export const NewSessionModal = ({
  isOpen,
  onClose,
  onSubmit,
}: NewSessionModalProps) => {
  const {
    NewSessionModal__Form,
    NewSessionModal__Section,
    NewSessionModal__Section__Title,
    NewSessionModal__Feelings,
    NewSessionModal__FeelingOption,
    NewSessionModal__FeelingOption__Selected,
    NewSessionModal__FeelingOption__Emoji,
    NewSessionModal__MoodContainer,
    NewSessionModal__MoodItem,
    NewSessionModal__MoodValue,
    NewSessionModal__ExerciseList,
    NewSessionModal__ExerciseList__Header,
    NewSessionModal__ExerciseItem,
    NewSessionModal__ExerciseItem__SetsPercentage,
    NewSessionModal__Actions,
    NewSessionModal__RemoveButton,
  } = styles;

  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [feeling, setFeeling] = useState<FeelingType | "">("");
  const [moodBefore, setMoodBefore] = useState(5);
  const [moodAfter, setMoodAfter] = useState(5);
  const [exercises, setExercises] = useState<Exercise[]>([
    { type: "snatch", variation: "none", sets: 0, percentage: 0 },
  ]);
  const [technicalComments, setTechnicalComments] = useState("");

  const handleAddExercise = () => {
    setExercises([
      ...exercises,
      { type: "snatch", variation: "none", sets: 0, percentage: 0 },
    ]);
  };

  const handleRemoveExercise = (index: number) => {
    if (exercises.length > 1) {
      setExercises(exercises.filter((_, i) => i !== index));
    }
  };

  const handleExerciseChange = (
    index: number,
    field: keyof Exercise,
    value: ExerciseType | VariationType | number
  ) => {
    const updatedExercises = [...exercises];
    const updatedExercise = {
      ...updatedExercises[index],
      [field]: value,
    };

    // If exercise type changed, reset variation to "none" if it's not valid
    if (field === "type") {
      const validVariations = getVariationsForExercise(value as ExerciseType);
      if (!validVariations.includes(updatedExercise.variation)) {
        updatedExercise.variation = "none";
      }
    }

    updatedExercises[index] = updatedExercise;
    setExercises(updatedExercises);
  };

  const handleSubmit = () => {
    if (title.trim() && exercises.some((e) => e.sets > 0)) {
      onSubmit({
        title: title.trim(),
        duration: duration.trim() || "",
        feeling: feeling,
        moodBefore: moodBefore,
        moodAfter: moodAfter,
        exercises: exercises.filter((e) => e.sets > 0),
        technicalComments: technicalComments.trim(),
      });
      handleClose();
    }
  };

  const handleClose = () => {
    setTitle("");
    setDuration("");
    setFeeling("");
    setMoodBefore(5);
    setMoodAfter(5);
    setExercises([{ type: "snatch", variation: "none", sets: 0, percentage: 0 }]);
    setTechnicalComments("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="New Training Session"
      size="medium"
    >
      <div className={NewSessionModal__Form}>
        <IonList>
          <IonItem>
            <IonLabel position="stacked">Session Title</IonLabel>
            <IonInput
              value={title}
              placeholder="e.g., Upper Body Power"
              onIonInput={(e) => setTitle(e.detail.value!)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Duration</IonLabel>
            <IonInput
              value={duration}
              placeholder="e.g., 85 min"
              onIonInput={(e) => setDuration(e.detail.value!)}
            />
          </IonItem>
        </IonList>

        <div className={NewSessionModal__Section}>
          <h3 className={NewSessionModal__Section__Title}>How are you feeling?</h3>
          <div className={NewSessionModal__Feelings}>
            {FEELING_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`${NewSessionModal__FeelingOption} ${
                  feeling === option.value ? NewSessionModal__FeelingOption__Selected : ""
                }`}
                onClick={() => setFeeling(option.value)}
              >
                <span className={NewSessionModal__FeelingOption__Emoji}>{option.emoji}</span>
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={NewSessionModal__Section}>
          <h3 className={NewSessionModal__Section__Title}>Mood</h3>
          <div className={NewSessionModal__MoodContainer}>
            <div className={NewSessionModal__MoodItem}>
              <IonLabel>Before (out of 10)</IonLabel>
              <div className={NewSessionModal__MoodValue}>{moodBefore}</div>
              <IonRange
                min={1}
                max={10}
                step={1}
                value={moodBefore}
                onIonChange={(e) => setMoodBefore(e.detail.value as number)}
              />
            </div>
            <div className={NewSessionModal__MoodItem}>
              <IonLabel>After (out of 10)</IonLabel>
              <div className={NewSessionModal__MoodValue}>{moodAfter}</div>
              <IonRange
                min={1}
                max={10}
                step={1}
                value={moodAfter}
                onIonChange={(e) => setMoodAfter(e.detail.value as number)}
              />
            </div>
          </div>
        </div>

        <div className={NewSessionModal__ExerciseList}>
          <div className={NewSessionModal__ExerciseList__Header}>
            <h3 className={NewSessionModal__Section__Title}>Exercises</h3>
            <IonButton size="small" fill="outline" onClick={handleAddExercise}>
              <IonIcon icon={addOutline} slot="start" />
              Add Exercise
            </IonButton>
          </div>

            {exercises.map((exercise, index) => (
              <div key={index} className={NewSessionModal__ExerciseItem}>
                <IonList>
                  <IonItem>
                    <IonLabel position="stacked">Exercise</IonLabel>
                    <IonSelect
                      value={exercise.type}
                      placeholder="Select exercise"
                      onIonChange={(e) =>
                        handleExerciseChange(index, "type", e.detail.value)
                      }
                    >
                      {EXERCISE_OPTIONS.map((option) => (
                        <IonSelectOption key={option.value} value={option.value}>
                          {option.label}
                        </IonSelectOption>
                      ))}
                    </IonSelect>
                  </IonItem>

                  <IonItem>
                    <IonLabel position="stacked">Variation</IonLabel>
                    <IonSelect
                      value={exercise.variation}
                      placeholder="Select variation"
                      onIonChange={(e) =>
                        handleExerciseChange(index, "variation", e.detail.value)
                      }
                    >
                      {getVariationsForExercise(exercise.type).map((variation) => (
                        <IonSelectOption key={variation} value={variation}>
                          {getVariationLabel(variation)}
                        </IonSelectOption>
                      ))}
                    </IonSelect>
                  </IonItem>

                  <div className={NewSessionModal__ExerciseItem__SetsPercentage}>
                    <IonItem>
                      <IonLabel position="stacked">Sets</IonLabel>
                      <IonInput
                        type="number"
                        value={exercise.sets}
                        placeholder="0"
                        onIonInput={(e) =>
                          handleExerciseChange(
                            index,
                            "sets",
                            Number(e.detail.value!) || 0
                          )
                        }
                      />
                    </IonItem>

                    <IonItem>
                      <IonLabel position="stacked">Percentage (%)</IonLabel>
                      <IonInput
                        type="number"
                        value={exercise.percentage}
                        placeholder="0"
                        onIonInput={(e) =>
                          handleExerciseChange(
                            index,
                            "percentage",
                            Number(e.detail.value!) || 0
                          )
                        }
                      />
                    </IonItem>
                  </div>
                </IonList>

                {exercises.length > 1 && (
                  <IonButton
                    fill="clear"
                    color="danger"
                    onClick={() => handleRemoveExercise(index)}
                    className={NewSessionModal__RemoveButton}
                  >
                    <IonIcon icon={trashOutline} slot="start" />
                    Remove
                  </IonButton>
                )}
              </div>
            ))}
        </div>

        <div className={NewSessionModal__Section}>
          <h3 className={NewSessionModal__Section__Title}>Technical Comments (optional)</h3>
          <IonItem>
            <IonTextarea
              value={technicalComments}
              placeholder="Add any technical notes or observations..."
              rows={4}
              onIonInput={(e) => setTechnicalComments(e.detail.value!)}
            />
          </IonItem>
        </div>

        <div className={NewSessionModal__Actions}>
            <IonButton expand="block" onClick={handleSubmit}>
              Save Session
            </IonButton>
            <IonButton expand="block" fill="outline" onClick={handleClose}>
              Cancel
            </IonButton>
          </div>
        </div>
    </Modal>
  );
};

export default NewSessionModal;
