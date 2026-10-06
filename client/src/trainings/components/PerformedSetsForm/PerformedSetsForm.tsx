import styled, {css} from "styled-components";
import {Controller, Control, UseFormSetValue} from "react-hook-form";
import {FlexContainer, Text} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBolt, faCheck, faRetweet} from "@fortawesome/free-solid-svg-icons";
import {PerformedSet} from "../../training.interface";
import {displaySet, isPerformedSetCompleted} from "../../training.utils";
import {SetInput} from "../SetInput/SetInput";
import {SetsHeader} from "../SetsHeader/SetsHeader";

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

const CenteredCell = styled(FlexContainer).attrs({
    items: 'center',
    justify: 'center'
})`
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

const StyledFlexContainer = styled(FlexContainer)`
    flex: 1;
`

interface SetFormValue {
    weight: number | string;
    value: number | string;
    completed: boolean;
}

export interface PerformedSetsFormProps {
    fields: Array<{ id: string }>;
    previousSets: PerformedSet[];
    watchedSets: SetFormValue[];
    sets: Array<{ quantity: string; type: string }>;
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

export const PerformedSetsForm = ({fields, previousSets, watchedSets, sets, control, setValue}: PerformedSetsFormProps) => {
    return (
        <StyledFlexContainer direction={'column'} gap={'xxs'}>
            <SetsHeader/>

            {fields.map((field, index) => {
                const previous = previousSets[index];
                const isCompleted = watchedSets?.[index]?.completed;
                const weightValue = watchedSets?.[index]?.weight;
                const repsValue = watchedSets?.[index]?.value;
                const set = sets[index];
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
        </StyledFlexContainer>
    );
};
