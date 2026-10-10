import {useState} from "react";
import clsx from "clsx";
import {Link} from "react-router-dom";
import {Badge, Button, Modal, Text, Textarea} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown, faChevronUp} from "@fortawesome/free-solid-svg-icons";
import {PerformedSet, TrainingDay, TrainingExercise} from "../../training.interface";
import {isExerciseDone, isSetDone, observationOf, setsDone, valueOf, weightOf} from "../../training.utils";
import {addPerformedSet, removeLastPerformedSet, repeatPrevious, setNextSet, setObservation, updatePerformedSet} from "../../trainingDay.utils";
import {setsLine, unitOf, weightsLine} from "../../../routines/routine.utils";
import {coverImage} from "../../../exercises/exercise.utils";
import {ExerciseThumbnail} from "../../../exercises/components/ExerciseThumbnail/ExerciseThumbnail";
import {ExerciseTechnique} from "../../../exercises/components/ExerciseTechnique/ExerciseTechnique";
import {formatNumber} from "../../../shared/utils/number.utils";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";
import {NextSetPill, NextSetSelector} from "../NextSetBadge";
import {nextSetOption} from "../../nextSet.options";
import {PerformedSetRow} from "./PerformedSetRow";

export interface PreviousPerformance {
    performedSets: PerformedSet[];
    nextSet?: TrainingExercise['nextSet'];
    observations: string[];
    /** "la última semana" o "tu último entrenamiento". */
    label: string;
}

interface Props {
    exercise: TrainingExercise;
    previous?: PreviousPerformance;
    open: boolean;
    onToggle: () => void;
    update: (updater: (day: TrainingDay) => TrainingDay) => void;
    isRounds: boolean;
}

/**
 * La serie de la vez pasada para comparar: la misma posición si se completó; si
 * no (o si hoy hay más series), la última que sí se completó.
 */
const previousSetFor = (previous: PreviousPerformance | undefined, index: number) => {
    const sets = previous?.performedSets || [];
    if (sets[index] && isSetDone(sets[index])) return sets[index];
    return [...sets].reverse().find(isSetDone);
};

const calloutClassName = {
    success: 'border-success-line bg-success-soft text-success-fg',
    warning: 'border-warning-line bg-warning-soft text-warning-fg',
    danger: 'border-danger-line bg-danger-soft text-danger-fg',
};

/**
 * Lo que se decidió la vez pasada para el peso. Es lo primero que se lee al
 * abrir el ejercicio: define con cuánto arrancar las series de hoy.
 */
const PreviousNextSet = ({previous}: { previous: PreviousPerformance }) => {
    const option = nextSetOption(previous.nextSet);
    if (!option) return null;
    const when = previous.label === 'la última semana' ? 'La última semana' : `En ${previous.label}`;
    return (
        <div role={'note'} className={clsx('flex w-fit items-center gap-sm rounded-md border border-solid px-md py-xs', calloutClassName[option.intent])}>
            <span aria-hidden={true} className={'text-sm leading-none font-bold'}>{option.icon}</span>
            <Text tag={'span'} size={'sm'}>
                {when} marcaste <strong>{option.label} el peso</strong>
            </Text>
        </div>
    );
};

const unitText = {reps: 'reps', seconds: 'segundos', minutes: 'minutos'};

const doneSetLabel = (set: PerformedSet) => {
    const weight = weightOf(set);
    return weight === null ? `${formatNumber(valueOf(set) as number)}` : `${formatNumber(valueOf(set) as number)}×${formatNumber(weight)}`;
};

/**
 * Un ejercicio del registro (diseño 1a). Cerrado muestra el objetivo y, si ya
 * se hizo algo, las series hechas y la decisión de peso. Abierto, cada serie
 * con lo de la vez pasada, "+ Serie", la decisión de peso y las observaciones.
 */
export const ExerciseRegisterCard = ({exercise, previous, open, onToggle, update, isRounds}: Props) => {
    const isMobile = useIsMobile();
    const [showTechnique, setShowTechnique] = useState(false);
    const id = exercise._id as string;
    const unit = unitOf(exercise);
    const done = setsDone(exercise);
    const total = exercise.performedSets.length;
    const complete = isExerciseDone(exercise);
    const targetWeights = weightsLine(exercise.sets);
    const historyId = exercise.base.baseId || exercise.base._id;
    const setLabel = isRounds ? 'Ronda' : 'Serie';

    return (
        <div className={clsx('overflow-hidden rounded-xl border bg-surface', open ? 'border-line shadow-md' : 'border-line-muted')}>
            <button type={'button'} aria-expanded={open} onClick={onToggle}
                    className={'flex w-full cursor-pointer items-center gap-md border-0 bg-transparent px-lg py-md text-left'}>
                <ExerciseThumbnail src={coverImage(exercise.base)} alt={''} fit={'contain'}
                                   className={clsx('aspect-square flex-none rounded-md bg-surface', isMobile ? 'w-[48px]' : 'w-[64px]')}/>
                <span className={'flex min-w-0 flex-1 flex-col gap-[3px]'}>
                    <span className={'flex flex-wrap items-center gap-sm'}>
                        <Text tag={'span'} size={'md'} weight={'semiBold'}>{exercise.base.name}</Text>
                        {complete && <Badge intent={'success'} size={'xs'} shape={'rounded'}>✓ Completo</Badge>}
                    </span>
                    <Text tag={'span'} size={'xs'} color={'muted'} className={'tabular-nums'}>
                        Objetivo {setsLine(exercise.sets)} {unitText[unit]}{targetWeights ? ` · ${targetWeights} kg` : ''}
                    </Text>
                    {!open && done > 0 && (
                        <span className={'flex flex-wrap items-center gap-xxs pt-[4px]'}>
                            {exercise.performedSets.filter(isSetDone).map((set, index) => (
                                <span key={index} className={'rounded-sm bg-surface-sunken px-sm py-[2px] text-xs font-semibold tabular-nums'}>
                                    {doneSetLabel(set)}
                                </span>
                            ))}
                            <NextSetPill value={exercise.nextSet}/>
                        </span>
                    )}
                </span>
                <Text tag={'span'} size={'xs'} color={'subtle'} className={'flex-none tabular-nums'}>{done}/{total}</Text>
                <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} className={'w-[16px] flex-none text-fg-muted'}/>
            </button>

            {open && (
                <div className={'flex flex-col gap-md border-t border-line-muted px-lg pt-md pb-lg'}>
                    {previous && <PreviousNextSet previous={previous}/>}
                    <div className={'flex flex-wrap items-center justify-between gap-sm'}>
                        <div className={'flex items-center gap-md'}>
                            <Button variant={'link'} size={'sm'} onClick={() => setShowTechnique(true)}>Instrucciones</Button>
                            {historyId && (
                                <Link to={`/ejercicios/${exercise.base._id}`} className={'text-sm font-semibold text-fg-muted no-underline hover:underline'}>
                                    Historial
                                </Link>
                            )}
                        </div>
                        {previous && (
                            <Button variant={'outline'} intent={'neutral'} size={'sm'}
                                    onClick={() => update(day => repeatPrevious(day, id, previous.performedSets))}>
                                ↻ Repetir {previous.label} completa
                            </Button>
                        )}
                    </div>

                    <div className={'flex flex-col gap-sm'}>
                        {exercise.performedSets.map((set, index) => (
                            <PerformedSetRow key={index} set={set} index={index} unit={unit} setLabel={setLabel}
                                             exerciseName={exercise.base.name}
                                             previous={previousSetFor(previous, index)}
                                             onChange={changes => update(day => updatePerformedSet(day, id, index, changes))}/>
                        ))}
                        {!isRounds && (
                            <div className={'flex gap-sm pl-sm'}>
                                <Button variant={'ghost'} size={'sm'} onClick={() => update(day => addPerformedSet(day, id))}>+ Serie</Button>
                                {total > 1 && (
                                    <Button variant={'ghost'} intent={'neutral'} size={'sm'} onClick={() => update(day => removeLastPerformedSet(day, id))}>
                                        − Quitar última
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    <div className={'flex flex-wrap gap-lg border-t border-line-muted pt-md'}>
                        <div className={'flex flex-[1_1_280px] flex-col gap-sm'}>
                            <Text tag={'span'} size={'xs'} weight={'semiBold'}>La próxima vez, el peso…</Text>
                            <NextSetSelector value={exercise.nextSet} exerciseName={exercise.base.name}
                                             onChange={value => update(day => setNextSet(day, id, value))}/>
                        </div>
                        <div className={'flex-[1_1_320px]'}>
                            <Textarea label={'Observaciones'} rows={3} value={observationOf(exercise)}
                                      placeholder={previous?.observations?.length ? `La vez pasada: ${previous.observations.join(' · ')}` : 'Técnica, molestias, cómo te sentiste…'}
                                      onChange={text => update(day => setObservation(day, id, text))}/>
                        </div>
                    </div>
                </div>
            )}

            <Modal open={showTechnique} onClose={() => setShowTechnique(false)} title={exercise.base.name} size={'lg'}>
                <ExerciseTechnique exercise={exercise.base}/>
            </Modal>
        </div>
    );
};
