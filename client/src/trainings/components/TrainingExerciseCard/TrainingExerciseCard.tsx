import {useState} from "react";
import styled, {css} from "styled-components";
import {useForm, useFieldArray, Controller} from "react-hook-form";
import {Divider, FlexContainer, ProgressBar, Text} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBolt, faCheck, faClock, faComment, faRetweet} from "@fortawesome/free-solid-svg-icons";
import {TrainingExercise, PerformedSet, NextSet} from "../../training.interface";
import {completedPerformedSetsQuantity, displaySet, isPerformedSetCompleted} from "../../training.utils";
import {ExerciseImageHeader} from "../ExerciseImageHeader/ExerciseImageHeader";
import {NextSessionButtons} from "../NextSessionButtons/NextSessionButtons";
import {NextSessionButton} from "../NextSessionButtons/NextSessionButton";
import {SetInput} from "../SetInput/SetInput";

interface SetFormValues {
    weight: number | string;
    value: number | string;
    completed: boolean;
}

interface ExerciseFormValues {
    sets: SetFormValues[];
    nextSet: NextSet;
    observation: string;
}

export interface TrainingExerciseCardProps {
    exercise: TrainingExercise;
    prevExercise?: TrainingExercise;
    rest?: number;
    superset?: string;
    className?: string;
    onSubmitSet?: (setIndex: number, data: { weight: number; value: number }) => void;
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
`;

const EllipsisText = styled(Text)`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const NameContainer = styled(FlexContainer)`
    overflow: hidden;
    min-width: 0;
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

const SupersetText = styled(Text)`
    background-color: ${({theme}: any) => theme.colors.primary.lightest};
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const CenteredCell = styled(FlexContainer).attrs({
    items: 'center',
    justify: 'center'
})`
`;


const RestContainer = styled(FlexContainer)`
    padding-top: ${({theme}: any) => theme.spacing.xxs}px;
    border-top: ${({theme}: any) => theme.border};
    color: ${({theme}: any) => theme.colors.typographic.fade};

    svg {
        font-size: 12px;
    }
`;

const SetInputCell = styled.div`
    position: relative;
`;

const RepeatButton = styled.button`
    position: absolute;
    top: -8px;
    right: -4px;
    background: ${({theme}: any) => theme.colors.card.background};
    border: ${({theme}: any) => theme.border};
    border-radius: 50%;
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    color: ${({theme}: any) => theme.colors.typographic.fade};
    font-size: 11px;
    z-index: 1;

    &:hover {
        color: ${({theme}: any) => theme.colors.primary.normal};
        border-color: ${({theme}: any) => theme.colors.primary.normal};
    }
`;

const ShortcutsContainer = styled.div`
    grid-column: 1 / 6;
    display: flex;
    gap: ${({theme}: any) => theme.spacing.xxs}px;
    align-items: center;
    justify-content: flex-end;
    padding: ${({theme}: any) => theme.spacing.xxs}px 0;
`;

const ShortcutChip = styled.button`
    background: none;
    border: ${({theme}: any) => theme.border};
    border-radius: ${({theme}: any) => theme.inputs.borderRadius}px;
    color: ${({theme}: any) => theme.colors.typographic.solid};
    font-size: ${({theme}: any) => theme.font.size.xxs}px;
    padding: 2px ${({theme}: any) => theme.spacing.xs}px;
    cursor: pointer;
    transition: all 0.15s ease;

    &:hover {
        background-color: ${({theme}: any) => theme.colors.primary.darken};
        color: ${({theme}: any) => theme.colors.primary.light};
        border-color: ${({theme}: any) => theme.colors.primary.dark};
    }
`;

const ObservationButton = styled.button<{ active?: boolean }>`
    background: none;
    border: none;
    cursor: pointer;
    padding: ${({theme}: any) => theme.spacing.xxs}px;
    color: ${({theme}: any) => theme.colors.typographic.fade};
    font-size: ${({theme}: any) => theme.font.size.sm}px;
    transition: color 0.15s ease;

    ${({theme, active}: any) => active && css`
        color: ${theme.colors.primary.normal};
    `}

    &:hover {
        color: ${({theme}: any) => theme.colors.primary.normal};
    }
`;

const ObservationTextarea = styled.textarea`
    width: 100%;
    padding: ${({theme}: any) => theme.spacing.xs}px;
    border-radius: ${({theme}: any) => theme.inputs.borderRadius}px;
    border: ${({theme}: any) => theme.border};
    background-color: ${({theme}: any) => theme.colors.gray.darken};
    color: ${({theme}: any) => theme.colors.typographic.solid};
    font-size: ${({theme}: any) => theme.font.size.xs}px;
    box-sizing: border-box;
    outline: none;
    resize: vertical;
    min-height: 60px;
    font-family: inherit;
    transition: border-color 0.2s ease;

    &:focus {
        border-color: ${({theme}: any) => theme.colors.primary.normal};
    }

    &::placeholder {
        color: ${({theme}: any) => theme.colors.typographic.fade};
    }
`;

// --- Helpers ---

interface SetShortcut {
    value: number | string;
    weight?: number;
}

const buildShortcuts = (set: { quantity: string; type: string }, prevPerformedSet?: PerformedSet): SetShortcut[] => {
    let quantity: number;
    try {
        quantity = Number(set.quantity);
    } catch {
        return [];
    }

    const quantities = [quantity, quantity - 1, quantity - 2].filter(q => q > 0);

    if (!prevPerformedSet) return quantities.map(q => ({value: q}));

    if (set.type === 'quantity') {
        return quantities.map(q => ({value: q, weight: prevPerformedSet.weight}));
    }

    return quantities.map(q => ({value: q}));
};

const displayShortcut = (shortcut: SetShortcut): string => {
    if (!shortcut.weight) return String(shortcut.value);
    return `${shortcut.value} x ${shortcut.weight}`;
};

const formatPrevious = (set?: PerformedSet): string => {
    if (!set || (!set.value && !set.weight)) return '-';
    return `${set.value} x ${set.weight}`;
};

// --- Component ---

export const TrainingExerciseCard = ({
                                         exercise,
                                         prevExercise,
                                         rest,
                                         superset,
                                         className = '',
                                         onSubmitSet,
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

    const {control, watch, setValue, getValues} = useForm<ExerciseFormValues>({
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
    const completedSetsCount = completedPerformedSetsQuantity(watchedSets as unknown as PerformedSet[])
    const completedPercentage = Math.floor((completedSetsCount / exercise.sets.length) * 100);

    const image = exercise.base.images?.[0];
    const imageSrc = image?.storedUrl || image?.url || image?.file;

    return (
        <CardContainer className={className} superset={superset}>
            <ExerciseImageHeader exercise={exercise.base}/>
            <CardBody>
                <FlexContainer justify={'space-between'}>
                    <NameContainer>
                        {imageSrc && (
                            <ExerciseIcon
                                src={imageSrc}
                                alt={exercise.base.name}
                            />
                        )}
                        <FlexContainer direction={'column'} gap={'none'} style={{overflow: 'hidden'}}>
                            <FlexContainer direction={'row'} gap={'xs'} align={'center'}>
                                {superset && (
                                    <SupersetText size={'sm'} weight={'semiBold'} color={'primary.dark'}>{superset}</SupersetText>
                                )}
                                <EllipsisText size={'md'} weight={'bold'} title={exercise.base.name}>
                                    {exercise.base.name}
                                </EllipsisText>
                            </FlexContainer>
                            {groupName && (
                                <EllipsisText size={'xs'} color={'fade'}>
                                    {groupName}
                                </EllipsisText>
                            )}
                        </FlexContainer>
                    </NameContainer>
                    {prevExercise?.nextSet && <NextSessionButton type={prevExercise?.nextSet} active={true} onClick={() => {}}/>}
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
                        const shortcuts = buildShortcuts(set, previous);

                        return (
                            <SetRow key={field.id} completed={isCompleted}>
                                <CenteredCell>
                                    <Text size={'xxs'} color={'fade'}>
                                        {index + 1}
                                    </Text>
                                </CenteredCell>

                                <CenteredCell>
                                    <Text size={'xxs'}>
                                        {formatPrevious(previous)}
                                    </Text>
                                </CenteredCell>
                                <CenteredCell>
                                    <Text size={'xxs'}>
                                        {set.quantity} {displaySet(set)}
                                    </Text>
                                </CenteredCell>

                                <SetInputCell>
                                    {previous?.value && (
                                        <RepeatButton
                                            type="button"
                                            onClick={() => setValue(`sets.${index}.value`, previous.value)}
                                        >
                                            <FontAwesomeIcon icon={faRetweet}/>
                                        </RepeatButton>
                                    )}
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
                                </SetInputCell>

                                <SetInputCell>
                                    {previous?.weight && (
                                        <RepeatButton
                                            type="button"
                                            onClick={() => setValue(`sets.${index}.weight`, previous.weight)}
                                        >
                                            <FontAwesomeIcon icon={faRetweet}/>
                                        </RepeatButton>
                                    )}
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
                                </SetInputCell>

                                {isPerformedSetCompleted(watchedSets?.[index]) &&
                                    <CheckContainer>
                                        <FontAwesomeIcon icon={faCheck} size={'xs'}/>
                                    </CheckContainer>}

                                {shortcuts.length > 0 && !isCompleted && (
                                    <ShortcutsContainer>
                                        <FontAwesomeIcon icon={faBolt} size={'xs'}/>
                                        {shortcuts.map((s, i) => (
                                            <ShortcutChip key={`shortcut-${index}-${i}`} type="button" onClick={() => {
                                                setValue(`sets.${index}.value`, s.value);
                                                if (s.weight) {
                                                    setValue(`sets.${index}.weight`, s.weight);
                                                }
                                            }}>
                                                {displayShortcut(s)}
                                            </ShortcutChip>
                                        ))}
                                    </ShortcutsContainer>
                                )}
                            </SetRow>
                        );
                    })}
                </FlexContainer>
                <Divider />
                <FlexContainer align={'center'} justify={'space-between'}>
                    <FlexContainer align={'center'}>
                        <Text size={'xs'} color={'fade'}>
                            The next sesion:
                        </Text>
                        <NextSessionButtons value={nextSet} onChange={(value) => {
                            setValue('nextSet', value);
                        }}/>
                    </FlexContainer>
                    <ObservationButton
                        type="button"
                        active={showObservation}
                        onClick={() => setShowObservation(!showObservation)}
                    >
                        <FontAwesomeIcon icon={faComment}/>
                    </ObservationButton>
                </FlexContainer>

                {showObservation && (
                    <Controller
                        control={control}
                        name="observation"
                        render={({field}) => (
                            <ObservationTextarea
                                {...field}
                                placeholder="Add observation..."
                            />
                        )}
                    />
                )}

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
