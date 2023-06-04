/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {ExerciseDetailsPageHeaderContainer} from "./ExerciseDetailsPageHeaderContainer";
import {ConfirmationPopoverButton, EditButton, Text, TrashButton} from "@consus/react-ui-v2";
import {Link} from "react-router-dom";
import {Exercise} from "../../exercise.interface";

interface Props {
    exercise: Exercise,
    onExerciseRemove: () => Promise<void>;
    showButtons?: boolean
}

export const ExerciseDetailsHeader = ({
                                          exercise,
                                          onExerciseRemove,
                                          showButtons = true,
}: Props) => {
    return <ExerciseDetailsPageHeaderContainer>
        <Text size={'lg'} weight={'semiBold'}>{exercise.name}</Text>
        {
            showButtons && <div>
                <ConfirmationPopoverButton message={'¿Estas seguro que queres eliminar el ejercicio?'}
                                           onAccept={onExerciseRemove}>
                    {
                        ({onClick}) => <TrashButton circle onClick={onClick}/>
                    }
                </ConfirmationPopoverButton>
                <Link to={`/ejercicios/${exercise._id}/editar`}>
                    <EditButton circle onClick={() => {
                    }}
                                variant={'secondary'}/>
                </Link>
            </div>
        }
    </ExerciseDetailsPageHeaderContainer>
};
