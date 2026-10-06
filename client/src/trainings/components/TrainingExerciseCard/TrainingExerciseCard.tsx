import {useEffect, useState} from "react";
import styled, {css} from "styled-components";
import {useFieldArray, useForm} from "react-hook-form";
import {Divider, FlexContainer} from "@consus/react-ui";
import {NextSet, PerformedSet, TrainingExercise} from "../../training.interface";
import {completedPerformedSetsQuantity} from "../../training.utils";
import {ExerciseImageHeader} from "../ExerciseImageHeader/ExerciseImageHeader";
import {TrainingExerciseName} from "../TrainingExerciseName/TrainingExerciseName";
import {NextSessionButton} from "../NextSessionButtons/NextSessionButton";
import {ExerciseProgressBar} from "../ExerciseProgressBar/ExerciseProgressBar";
import {PerformedSetsForm} from "../PerformedSetsForm/PerformedSetsForm";
import {NextSessionForm} from "../NextSessionForm/NextSessionForm";

export interface SetFormValues {
    weight: number | string;
    value: number | string;
    completed: boolean;
}

export interface ExerciseFormValues {
    sets: SetFormValues[];
    nextSet: NextSet | string;
    observation: string;
}

export interface TrainingExerciseCardProps {
    exercise: TrainingExercise;
    prevExercise?: TrainingExercise;
    rest?: number;
    superset?: string;
    className?: string;
    onExerciseChange?: (data: ExerciseFormValues) => void;
}

// --- Styled Components ---

const CardContainer = styled.div<{ superset?: string }>`
    border-radius: ${({theme}: any) => theme.borderRadius}px;
    overflow: hidden;
    background-color: ${({theme}: any) => theme.colors.card.background};
    border: ${({theme}: any) => theme.border};

    ${({theme, superset}: any) => superset && css`
        border-left: 3px solid ${theme.colors.primary.normal};
    `}

    @media (min-width: 768px) {
        display: grid;
        grid-template-columns: 0.3fr 1fr;
        flex-direction: row;
    }
`;

const CardBody = styled.div`
    padding: ${({theme}: any) => theme.spacing.sm}px;
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.sm}px;
`;


export const TrainingExerciseCard = ({
                                         exercise,
                                         prevExercise,
                                         superset,
                                         className = '',
                                         onExerciseChange,
                                     }: TrainingExerciseCardProps) => {
    const groupName = exercise.base.group?.name;
    const previousSets = prevExercise?.performedSets || [];

    const totalSetsCount = exercise.sets.length;

    const defaultSets: SetFormValues[] = exercise.sets.map((set, index) => {
        const performed = exercise.performedSets[index];
        const hasData = performed && (performed.value || performed.weight);
        return {
            weight: performed?.weight || '',
            value: performed?.value || '',
            completed: !!hasData,
        };
    });

    const [showObservation, setShowObservation] = useState(!!exercise.observations?.length);

    const {control, watch, setValue} = useForm<ExerciseFormValues>({
        defaultValues: {
            sets: defaultSets,
            nextSet: exercise.nextSet ?? '',
            observation: exercise.observations?.join('\n') || '',
        },
    });

    const nextSet = watch('nextSet');

    const {fields} = useFieldArray({
        control,
        name: 'sets',
    });

    const watchedSets = watch('sets');

    useEffect(() => {
        if (!onExerciseChange) return;
        const {unsubscribe} = watch((values) => {
            onExerciseChange(values as ExerciseFormValues);
        });
        return unsubscribe;
    }, [watch, onExerciseChange]);

    const completedSetsCount = completedPerformedSetsQuantity(watchedSets as unknown as PerformedSet[])
    const completedPercentage = Math.floor((completedSetsCount / exercise.sets.length) * 100);

    const image = exercise.base.images?.[0];
    const imageSrc = image?.storedUrl || image?.url || image?.file;

    return (
        <CardContainer className={className} superset={superset}>
            <ExerciseImageHeader exercise={exercise.base}/>
            <CardBody>
                <FlexContainer justify={'space-between'}>
                    <TrainingExerciseName
                        name={exercise.base.name}
                        imageSrc={imageSrc}
                        superset={superset}
                        groupName={groupName}
                    />
                    {prevExercise?.nextSet &&
                        <NextSessionButton type={prevExercise?.nextSet} active={true} onClick={() => {
                        }}/>}
                </FlexContainer>
                <ExerciseProgressBar
                    completedPercentage={completedPercentage}
                    completedSetsCount={completedSetsCount}
                    totalSetsCount={totalSetsCount}
                />

                <PerformedSetsForm
                    fields={fields}
                    previousSets={previousSets}
                    watchedSets={watchedSets}
                    sets={exercise.sets}
                    control={control}
                    setValue={setValue}
                />
                <Divider/>
                <NextSessionForm
                    nextSet={nextSet as NextSet}
                    onNextSetChange={(value) => setValue('nextSet', value)}
                    showObservation={showObservation}
                    onToggleObservation={() => setShowObservation(!showObservation)}
                    control={control}
                />
            </CardBody>
        </CardContainer>
    );
};
