/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {ExerciseSet} from "../routine.interface";
import {renderSetType, SetType} from "../routine.utils";
import {FontSize, Text} from '@consus/react-ui-v2';

const Container = styled.div`

`

interface Props {
    sets: ExerciseSet[];
    size?: FontSize
    className?: string;
}

const quantityDisplay = (sets: ExerciseSet[]) => `${sets.map(set => set.quantity).join(',')} reps.`;
const secondsDisplay = (sets: ExerciseSet[]) => `${sets.map(set => set.quantity).join(',')} segs.`;
const quantityOrFailureDisplay = (sets: ExerciseSet[]) => {
    return `${sets.map(set => {
        if (set.type === SetType.FAILURE) {
            return `${set.quantity} (${renderSetType(set.type)})`
        }
        return set.quantity
    }).join(',')} reps.`
};
const defaultDisplay = (sets: ExerciseSet[]) => `${sets.map(set => set.quantity + ' - ' + renderSetType(set.type)).join(',')}`;

export const Sets = ({sets, size = 'xs', className = ''}: Props) => {
    const isAllQuantity = sets.every(set => set.type === SetType.QUANTITY);
    const isAllSeconds = sets.every(set => set.type === SetType.SECONDS);
    const isQuantityOrFailure = sets.every(set => [SetType.QUANTITY, SetType.FAILURE].includes(set.type as SetType));

    return (<Container className={`sets ${className}`}>
        <Text size={size} color={'fade'}>
            {
                isAllQuantity ? quantityDisplay(sets) :
                    (isQuantityOrFailure && quantityOrFailureDisplay(sets))
            }
            {
                isAllSeconds && secondsDisplay(sets)
            }
            {
                !isQuantityOrFailure && !isAllSeconds && defaultDisplay(sets)
            }
        </Text>
    </Container>)
};
