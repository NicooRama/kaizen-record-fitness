import {useState} from "react";
import {Controller, useForm, useWatch} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import {Button, Heading, PageHeaderBar, StepsProgress, StickyActionBar, Text} from "@consus/react-ui";
import {Routine} from "../../routine.interface";
import {emptyRoutine, routineIssues, toFormRoutine} from "../../routineForm.utils";
import {Exercise} from "../../../exercises/exercise.interface";
import {BackLink} from "../../../shared/components/BackLink";
import {NotifierService} from "../../../shared/notifier.service";
import {RoutineBasicDataStep} from "./RoutineBasicDataStep";
import {normalizeGoal} from "../../routine.utils";
import {RoutineDaysStep} from "./RoutineDaysStep";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    routine?: Routine;
    exercises: Exercise[];
    onSubmit: (routine: Routine) => Promise<unknown>;
    saving: boolean;
}

type Step = 'basic' | 'days';

/**
 * Crear / editar rutina en dos pasos: datos básicos y días con sus ejercicios.
 * Es un solo formulario: volver al paso 1 no pierde lo cargado en el 2.
 */
export const RoutineForm = ({routine, exercises, onSubmit, saving}: Props) => {
    const navigate = useNavigate();
    const isMobile = useIsMobile();
    const [step, setStep] = useState<Step>('basic');
    const [activeDay, setActiveDay] = useState(0);
    const [showErrors, setShowErrors] = useState(false);

    const {control, handleSubmit, trigger, formState: {errors}} = useForm<Routine>({
        defaultValues: routine ? toFormRoutine(routine) : emptyRoutine(),
    });
    const values = useWatch({control}) as Routine;
    const issues = routineIssues(values);

    const progress = [
        {id: 'basic', label: 'Datos básicos', done: !!values.name?.trim()},
        {id: 'days', label: isMobile ? '2' : 'Días y ejercicios', done: issues.length === 0},
    ];

    const goToDays = async () => {
        if (await trigger('name')) {
            setStep('days');
            window.scrollTo({top: 0});
        }
    };

    const submit = handleSubmit(async data => {
        const dataIssues = routineIssues(data);
        if (dataIssues.length > 0) {
            setShowErrors(true);
            setStep('days');
            setActiveDay(dataIssues[0].dayIndex);
            NotifierService.showError(dataIssues[0].message);
            return;
        }
        await onSubmit({...data, goal: normalizeGoal(data.goal)});
    }, () => setStep('basic'));

    const cancel = () => navigate(routine?._id ? `/rutinas/${routine._id}` : '/rutinas');
    const title = step === 'days' && values.name?.trim() ? values.name : routine ? `Editar ${routine.name}` : 'Nueva rutina';
    const maxWidth = step === 'basic' ? 'max-w-[820px]' : 'max-w-[1180px]';

    return (
        <form onSubmit={submit} noValidate className={'flex flex-1 flex-col'}>
            <PageHeaderBar sticky={'never'}>
                <div className={`mx-auto flex w-full ${maxWidth} flex-col gap-md`}>
                    <BackLink to={'/rutinas'}>Rutinas</BackLink>
                    <div className={'flex flex-wrap items-center justify-between gap-md'}>
                        <Heading level={1} size={'lg'}>{title}</Heading>
                        <Text tag={'span'} size={'xs'} color={'subtle'}>Paso {step === 'basic' ? 1 : 2} de 2</Text>
                    </div>
                    <StepsProgress label={'Progreso del formulario'} steps={progress}/>
                </div>
            </PageHeaderBar>

            <div className={`mx-auto w-full ${maxWidth} flex-1 pt-lg pb-x1`}>
                {step === 'basic'
                    ? <RoutineBasicDataStep control={control} errors={errors}/>
                    : <Controller name={'days'} control={control} render={({field}) => (
                        <RoutineDaysStep days={field.value} onChange={field.onChange} exercises={exercises}
                                         activeDay={activeDay} onActiveDayChange={setActiveDay} showErrors={showErrors}/>
                    )}/>}
            </div>

            <StickyActionBar>
                <div className={`mx-auto flex w-full ${maxWidth} items-center justify-between gap-sm`}>
                    {step === 'basic' ? <>
                        <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={cancel}>Cancelar</Button>
                        <Button type={'button'} intent={'brand'} onClick={goToDays}>
                            {isMobile ? 'Siguiente ›' : 'Siguiente: días y ejercicios ›'}
                        </Button>
                    </> : <>
                        <Button type={'button'} variant={'outline'} intent={'neutral'} onClick={() => setStep('basic')}>
                            {isMobile ? '‹ Datos' : '‹ Datos básicos'}
                        </Button>
                        <div className={'flex flex-1 justify-end gap-sm'}>
                            {!isMobile && <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={cancel}>Cancelar</Button>}
                            <Button type={'submit'} intent={'brand'} loading={saving} fullWidth={isMobile}>Guardar rutina</Button>
                        </div>
                    </>}
                </div>
            </StickyActionBar>
        </form>
    );
};
