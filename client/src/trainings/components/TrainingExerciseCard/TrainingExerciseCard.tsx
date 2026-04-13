import styled, {css} from "styled-components";
import {useForm, useFieldArray, Controller} from "react-hook-form";
import {FlexContainer, ProgressBar, Text} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faClock} from "@fortawesome/free-solid-svg-icons";
import {faImage} from "@fortawesome/free-regular-svg-icons";
import {TrainingExercise, TrainingExerciseHistory, PerformedSet} from "../../training.interface";
import {useState} from "react";
import {completedPerformedSetsQuantity, displaySet, isPerformedSetCompleted} from "../../training.utils";

// --- Types ---

interface SetFormValues {
    weight: number | string;
    value: number | string;
    completed: boolean;
}

interface ExerciseFormValues {
    sets: SetFormValues[];
}

export interface TrainingExerciseCardProps {
    exercise: TrainingExercise;
    history?: TrainingExerciseHistory;
    rest?: number;
    className?: string;
    onSubmitSet?: (setIndex: number, data: { weight: number; value: number }) => void;
}

// --- Styled Components ---

const CardContainer = styled.div`
    border-radius: ${({theme}: any) => theme.borderRadius}px;
    overflow: hidden;
    background-color: ${({theme}: any) => theme.colors.card.background};
    border: ${({theme}: any) => theme.border};
`;

const CheckContainer = styled.div`
    color: ${({theme}: any) => theme.colors.success.dark};
    background-color: ${({theme}: any) => theme.colors.success.lightest};
    border-radius: 100%;
    height: 25px;
    width: 25px;
    display: flex;
    align-items: center;
    justify-content: center;
    justify-self: center;
`;

const ImageHeader = styled.div<{ hasImage: boolean }>`
    position: relative;
    width: 100%;
    height: 180px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({theme}: any) => theme.colors.gray.darken};

    ${({hasImage}) => !hasImage && css`
        svg {
            font-size: 48px;
            color: ${({theme}: any) => theme.colors.gray.dark};
        }
    `}
`;

const ExerciseImg = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

const ImageOverlay = styled.div`
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: ${({theme}: any) => theme.spacing.sm}px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
    display: flex;
    align-items: flex-end;
    gap: ${({theme}: any) => theme.spacing.xs}px;
`;

const ExerciseIcon = styled.img`
    width: 40px;
    height: 40px;
    border-radius: ${({theme}: any) => theme.borderRadius}px;
    object-fit: cover;
    border: 2px solid rgba(255, 255, 255, 0.3);
`;

const CardBody = styled.div`
    padding: ${({theme}: any) => theme.spacing.sm}px;
    display: flex;
    flex-direction: column;
    gap: ${({theme}: any) => theme.spacing.sm}px;
`;

const SetsHeader = styled.div`
    display: grid;
    grid-template-columns: 30px 1fr 1fr 1fr 1fr 30px;
    gap: ${({theme}: any) => theme.spacing.xxs}px;
    align-items: center;
`;

const SetRow = styled.div<{ completed?: boolean }>`
    display: grid;
    grid-template-columns: 30px 1fr 1fr 1fr 1fr 30px;
    gap: ${({theme}: any) => theme.spacing.xxs}px;
    align-items: center;
    border-radius: ${({theme}: any) => theme.borderRadius}px;
    transition: background-color 0.2s ease;

    ${({theme, completed}: any) => completed && css`
        background-color: ${theme.colors.success.lighten}20;
    `}
`;

const SetNumberCell = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
`;

const PreviousCell = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: ${({theme}: any) => theme.colors.typographic.fade};
`;

const SetInput = styled.input<{ hasValue?: boolean }>`
    width: 100%;
    padding: ${({theme}: any) => theme.spacing.xxs}px ${({theme}: any) => theme.spacing.xs}px;
    border-radius: ${({theme}: any) => theme.inputs.borderRadius}px;
    border: ${({theme}: any) => theme.border};
    background-color: ${({theme}: any) => theme.colors.gray.darken};
    color: ${({theme}: any) => theme.colors.typographic.solid};
    text-align: center;
    font-size: ${({theme}: any) => theme.font.size.sm}px;
    box-sizing: border-box;
    outline: none;
    transition: border-color 0.2s ease;

    &:focus {
        border-color: ${({theme}: any) => theme.colors.primary.normal};
    }

    ${({theme, hasValue}: any) => hasValue && css`
        background-color: ${theme.colors.primary.darken};
        border-color: ${theme.colors.primary.dark};
        color: ${theme.colors.primary.light};
        font-weight: ${theme.font.weight.semiBold};
    `}
    &::-webkit-inner-spin-button,
    &::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    -moz-appearance: textfield;
`;

const CheckButton = styled.button<{ completed?: boolean }>`
    width: 36px;
    height: 36px;
    border-radius: ${({theme}: any) => theme.inputs.borderRadius}px;
    border: ${({theme}: any) => theme.border};
    background-color: ${({theme}: any) => theme.colors.gray.darken};
    color: ${({theme}: any) => theme.colors.typographic.fade};
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    margin: 0 auto;

    &:hover {
        border-color: ${({theme}: any) => theme.colors.primary.normal};
    }

    ${({theme, completed}: any) => completed && css`
        background-color: ${theme.colors.success.dark};
        border-color: ${theme.colors.success.dark};
        color: white;
    `}
`;

const RestContainer = styled(FlexContainer)`
    padding-top: ${({theme}: any) => theme.spacing.xxs}px;
    border-top: ${({theme}: any) => theme.border};
    color: ${({theme}: any) => theme.colors.typographic.fade};

    svg {
        font-size: 12px;
    }
`;

// --- Helpers ---

const getLastHistoryPerformedSets = (history?: TrainingExerciseHistory): PerformedSet[] => {
    if (!history?.exercises?.length) return [];
    const sorted = [...history.exercises].sort((a, b) => {
        const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return dateB - dateA;
    });
    return sorted[0]?.performedSets || [];
};

const formatPrevious = (set?: PerformedSet): string => {
    if (!set || (!set.value && !set.weight)) return '-';
    return `${set.value} x ${set.weight}`;
};

// --- Component ---

export const TrainingExerciseCard = ({
                                         exercise,
                                         history,
                                         rest,
                                         className = '',
                                         onSubmitSet,
                                     }: TrainingExerciseCardProps) => {
    const image = exercise.base.images?.[0];
    const imageSrc = image?.storedUrl || image?.url || image?.file;
    const groupName = exercise.base.group?.name;
    const previousSets = getLastHistoryPerformedSets(history);
    const [imageLoaded, setImageLoaded] = useState(false);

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

    const {control, watch, setValue, getValues} = useForm<ExerciseFormValues>({
        defaultValues: {
            sets: defaultSets,
        },
    });

    const {fields} = useFieldArray({
        control,
        name: 'sets',
    });

    const watchedSets = watch('sets');
    const completedSetsCount = completedPerformedSetsQuantity(watchedSets as unknown as PerformedSet[])
    const completedPercentage = Math.floor((completedSetsCount / exercise.sets.length) * 100);

    return (
        <CardContainer className={className}>
            <ImageHeader hasImage={!!imageSrc}>
                {imageSrc ? (
                    <>
                        {!imageLoaded && <FontAwesomeIcon icon={faImage}/>}
                        <ExerciseImg
                            src={imageSrc}
                            alt={exercise.base.name}
                            onLoad={() => setImageLoaded(true)}
                            style={!imageLoaded ? {display: 'none'} : undefined}
                        />
                    </>
                ) : (
                    <FontAwesomeIcon icon={faImage}/>
                )}
                <ImageOverlay>
                </ImageOverlay>
            </ImageHeader>

            <CardBody>
                <FlexContainer>
                    {imageSrc && (
                        <ExerciseIcon
                            src={imageSrc}
                            alt={exercise.base.name}
                        />
                    )}
                    <FlexContainer direction={'column'} gap={'none'}>
                        <Text size={'md'} weight={'bold'}>
                            {exercise.base.name}
                        </Text>
                        {groupName && (
                            <Text size={'xs'} color={'fade'}>
                                {groupName}
                            </Text>
                        )}
                    </FlexContainer>
                </FlexContainer>
                <FlexContainer direction={'column'} gap={'xxs'}>
                    <ProgressBar color={'primary.normal'} completed={completedPercentage}/>
                    <Text size={'xs'} color={'fade'}>
                        {completedSetsCount} / {totalSetsCount} sets
                    </Text>
                </FlexContainer>

                <FlexContainer direction={'column'} gap={'xxs'}>
                    <SetsHeader>
                        <Text size={'xxs'} color={'fade'} center>SET</Text>
                        <Text size={'xxs'} color={'fade'} center>ANT.</Text>
                        <Text size={'xxs'} color={'fade'} center>OBJ.</Text>
                        <Text size={'xxs'} color={'fade'} center>REPS</Text>
                        <Text size={'xxs'} color={'fade'} center>KG</Text>
                        <div/>
                    </SetsHeader>

                    {fields.map((field, index) => {
                        const previous = previousSets[index];
                        const isCompleted = watchedSets?.[index]?.completed;
                        const weightValue = watchedSets?.[index]?.weight;
                        const repsValue = watchedSets?.[index]?.value;
                        const set = exercise.sets[index];

                        return (
                            <SetRow key={field.id} completed={isCompleted}>
                                <SetNumberCell>
                                    <Text size={'xxs'} color={'fade'}>
                                        {index + 1}
                                    </Text>
                                </SetNumberCell>

                                <PreviousCell>
                                    <Text size={'xxs'}>
                                        {formatPrevious(previous)}
                                    </Text>
                                </PreviousCell>
                                <PreviousCell>
                                    <Text size={'xxs'}>
                                        {set.quantity} {displaySet(set)}
                                    </Text>
                                </PreviousCell>

                                <Controller
                                    control={control}
                                    name={`sets.${index}.value`}
                                    render={({field: inputField}) => (
                                        <SetInput
                                            {...inputField}
                                            type="number"
                                            placeholder="-"
                                            hasValue={!!repsValue}
                                        />
                                    )}
                                />

                                <Controller
                                    control={control}
                                    name={`sets.${index}.weight`}
                                    render={({field: inputField}) => (
                                        <SetInput
                                            {...inputField}
                                            type="number"
                                            placeholder="-"
                                            hasValue={!!weightValue}
                                        />
                                    )}
                                />
                                {isPerformedSetCompleted(watchedSets?.[index] as unknown as PerformedSet) &&
                                    <CheckContainer>
                                        <FontAwesomeIcon icon={faCheck} size={'xs'}/>
                                    </CheckContainer>}
                            </SetRow>
                        );
                    })}
                </FlexContainer>

                {/*{rest && rest > 0 && (*/}
                {/*    <RestContainer gap={'xxs'} align={'center'} justify={'center'}>*/}
                {/*        <FontAwesomeIcon icon={faClock} />*/}
                {/*        <Text size={'xs'} color={'fade'}>*/}
                {/*            Rest: {rest}s*/}
                {/*        </Text>*/}
                {/*    </RestContainer>*/}
                {/*)}*/}
            </CardBody>
        </CardContainer>
    );
};
