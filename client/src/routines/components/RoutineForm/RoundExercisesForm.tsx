/** @jsxImportSource @emotion/react */
import {Exercise} from "../../../exercises/exercise.interface";
import {DroppablePanel} from "@consus/react-ui-v2";
import {NewExerciseButton} from "./NewExerciseButton";
import {ExerciseGroupForm} from "./ExerciseGroupForm";
import {createRoutineExercise} from "../routine.utils";
import {moveDown, moveUp} from "../../../shared/lib/@consus/react-forms-v2/form.utils";

interface Props {
    form: any;
    dayIndex: number;
    removeExerciseGroup: (index: number) => void;
    onAddExerciseDrop: (event: any, id: string) => void;
    exercises: Exercise[];
    move: (from: number, to: number) => void;
}

export const RoundExercisesForm = ({
                                       form,
                                       dayIndex,
                                       removeExerciseGroup,
                                       onAddExerciseDrop,
                                       exercises,
                                       move,
                                   }: Props) => {

    const exerciseGroups = form.values.days[dayIndex].exerciseGroups;

    const createRoutineRoundExercise = (id: string) => createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise, 1);

    const exerciseGroupIndex = 0;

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
                                   onRemove={() => removeExerciseGroup(exerciseGroupIndex)}
                                   onSortUp={() => moveUp(move, exerciseGroupIndex)}
                                   onSortDown={() => moveDown(move, exerciseGroupIndex, exerciseGroups.length)}
                />
        }
    </>)
};
