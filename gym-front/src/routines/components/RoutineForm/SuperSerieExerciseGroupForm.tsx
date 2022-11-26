/** @jsxImportSource @emotion/react */
import {fontAwesomeToIcon} from "@consus/react-ui-v2";
import {ExerciseGroup} from "../../routine.interface";
import {Exercise} from "../../../exercises/exercise.interface";
import {faFireAlt} from "@fortawesome/free-solid-svg-icons";
import {ExerciseGroupForm} from "./ExerciseGroupForm";
import {createRoutineExercise} from "../routine.utils";


interface Props {
    exercises: Exercise[];
    dayIndex: number,
    exerciseGroupIndex: number,
    exerciseGroup: ExerciseGroup,
    onRemove: () => void;
    onSortUp: () => void;
    onSortDown: () => void;
}


export const SuperSerieExerciseGroupForm = ({
                                                exercises,
                                                exerciseGroup,
                                                dayIndex,
                                                exerciseGroupIndex,
                                                onRemove,
                                                onSortUp,
                                                onSortDown,
                                            }: Props) => {
    const createRoutineSuperserieExercise = (id: string) => createRoutineExercise(exercises.find((exercise => exercise._id === id)) as Exercise, 4);


    return (
        <ExerciseGroupForm title={'Super serie'} droppableText={'Arrastra para agregar un ejercicio a la super serie'}
                           icon={fontAwesomeToIcon(faFireAlt)}
                           color={'hsl(32deg 100% 48% / 28%)'}
                           dayIndex={dayIndex}
                           exerciseGroupIndex={exerciseGroupIndex}
                           onCreateRoutineExercise={createRoutineSuperserieExercise as any}
                           exerciseGroup={exerciseGroup}
                           onRemove={onRemove}
                           onSortUp={onSortUp}
                           onSortDown={onSortDown}
        />
    )
};
