/** @jsxImportSource @emotion/react */
import {Exercise} from "../../../exercises/exercise.interface";
import {DroppablePanel} from "@consus/react-ui-v2";
import {NewExerciseButton} from "./NewExerciseButton";
import {ExerciseGroupForm} from "./ExerciseGroupForm";
import {createRoutineExercise} from "../routine.utils";

interface Props {
    form: any;
    dayIndex: number;
    removeExerciseGroup: (index: number) => void;
    onAddExerciseDrop: (event: any, id: string) => void;
    exercises: Exercise[];
}

export const RoundExercisesForm = ({
                                       form,
                                       dayIndex,
                                       removeExerciseGroup,
                                       onAddExerciseDrop,
                                       exercises,
                                   }: Props) => {

    const exerciseGroups = form.values.days[dayIndex].exerciseGroups;

    const createRoutineRoundExercise = (id: string) => createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise, 1);

    return (<>
        {
            exerciseGroups.length === 0 ? <DroppablePanel
                onDrop={onAddExerciseDrop}>
                <NewExerciseButton
                    title={'Arrastra para agregar un ejercicio'}/>
            </DroppablePanel> :
                <ExerciseGroupForm title={'Ronda'}
                                   droppableText={'Arrastra para agregar un ejercicio a la ronda'}
                                   color={'white'}
                                   dayIndex={dayIndex}
                                   exerciseGroupIndex={0}
                                   exerciseGroup={exerciseGroups[0]}
                                   onCreateRoutineExercise={createRoutineRoundExercise as any}
                                   onRemove={() => removeExerciseGroup(0)} />
        }
    </>)
};
