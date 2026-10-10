import {Controller, useForm, useWatch} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import {
    Button,
    Heading,
    Input,
    NumberedSection,
    PageHeaderBar,
    RichInput,
    SegmentedControl,
    StepsProgress,
    StickyActionBar,
    Text,
    Typeahead,
} from "@consus/react-ui";
import {Exercise} from "../../exercise.interface";
import {Statics} from "../../../statics/static.hooks";
import {Static} from "../../../statics/static.interface";
import {cleanExercise, emptyExercise} from "../../exercise.utils";
import {BackLink} from "../../../shared/components/BackLink";
import {FieldLabel} from "../../../shared/components/form/FieldLabel";
import {StaticChipsField} from "../../../shared/components/form/StaticChipsField";
import {StringListField} from "../../../shared/components/form/StringListField";
import {ExerciseMediaField} from "./ExerciseMediaField";
import {useIsMobile} from "../../../shared/hooks/useIsMobile";

interface Props {
    exercise?: Exercise;
    statics: Statics;
    onSubmit: (exercise: Exercise) => Promise<unknown>;
    saving: boolean;
}

const NO_ACTION = '__none__';

const hasText = (values: string[] = []) => values.some(value => value.trim());

/**
 * Crear / editar ejercicio (diseño 4b): una sola pantalla con las cuatro
 * secciones numeradas. Cada sección marca si está completa y "Guardar" está
 * siempre disponible en la barra fija: solo el nombre es obligatorio.
 */
export const ExerciseForm = ({exercise, statics, onSubmit, saving}: Props) => {
    const navigate = useNavigate();
    const isMobile = useIsMobile();
    const {control, handleSubmit, formState: {errors}} = useForm<Exercise>({
        defaultValues: exercise ? {
            ...emptyExercise(),
            ...exercise,
            howTo: {shouldDo: exercise.howTo?.shouldDo || [], shouldNotDo: exercise.howTo?.shouldNotDo || []},
        } : emptyExercise(),
    });
    const values = useWatch({control}) as Exercise;

    const sections = [
        {id: 'basic', label: 'Datos básicos', done: !!values.name?.trim() && !!values.group && !!values.mainMuscle},
        {id: 'media', label: 'Imágenes y videos', done: (values.images?.length || 0) + (values.videos?.length || 0) > 0},
        {id: 'additional', label: 'Información adicional', done: !!values.action || (values.requiredEquipments?.length || 0) > 0 || (values.modalities?.length || 0) > 0},
        {id: 'instructions', label: 'Instrucciones', done: hasText(values.steps) || hasText(values.howTo?.shouldDo) || hasText(values.howTo?.shouldNotDo)},
    ];
    const doneCount = sections.filter(section => section.done).length;
    const saveHint = doneCount === sections.length
        ? 'Todas las secciones completas'
        : isMobile ? `${doneCount} de ${sections.length} completas` : 'Faltan secciones opcionales · podés guardar igual';

    const submit = handleSubmit(data => onSubmit(cleanExercise(data)));
    const cancel = () => navigate(exercise?._id ? `/ejercicios/${exercise._id}` : '/ejercicios');

    return (
        <form onSubmit={submit} noValidate className={'flex flex-1 flex-col'}>
            <PageHeaderBar sticky={'never'}>
                <div className={'mx-auto flex w-full max-w-[820px] flex-col gap-md'}>
                    <BackLink to={'/ejercicios'}>Ejercicios</BackLink>
                    <Heading level={1} size={'lg'}>{exercise ? `Editar ${exercise.name}` : 'Nuevo ejercicio'}</Heading>
                    <StepsProgress label={'Progreso del formulario'}
                                   steps={sections.map((section, index) => ({
                                       id: section.id,
                                       label: isMobile ? String(index + 1) : section.label,
                                       done: section.done,
                                   }))}/>
                </div>
            </PageHeaderBar>

            <div className={'mx-auto flex w-full max-w-[820px] flex-1 flex-col gap-lg pt-lg pb-x1'}>
                <NumberedSection number={1} title={'Datos básicos'} description={'Cómo se llama y qué trabaja.'} done={sections[0].done} headingLevel={2}>
                    <div className={'flex flex-col gap-lg'}>
                        <Controller name={'name'} control={control}
                                    rules={{validate: value => !!value?.trim() || 'Ingresá un nombre'}}
                                    render={({field}) => (
                                        <Input label={'Nombre'} required value={field.value} onTextChange={field.onChange}
                                               onBlur={field.onBlur} errorText={errors.name?.message}/>
                                    )}/>
                        <Controller name={'group'} control={control} render={({field}) => (
                            <StaticChipsField label={'Grupo'} options={statics.groups} value={field.value} onChange={field.onChange}/>
                        )}/>
                        <Controller name={'mainMuscle'} control={control} render={({field}) => (
                            <StaticChipsField label={'Músculo principal'} options={statics.muscles} value={field.value} onChange={field.onChange}/>
                        )}/>
                        <Controller name={'secondaryMuscles'} control={control} render={({field}) => (
                            <div className={'flex flex-col gap-sm'}>
                                <FieldLabel optional>Músculos secundarios</FieldLabel>
                                {/* El typeahead múltiple viene sin borde: la caja la pone el
                                    contenedor, como el campo de etiquetas del diseño. */}
                                <div className={'min-h-[42px] rounded-md border border-line bg-surface px-sm'}>
                                <Typeahead<Static & Record<string, unknown>>
                                    id={'secondaryMuscles'}
                                    multiple
                                    labelKey={'name'}
                                    placeholder={'Agregar músculo…'}
                                    options={statics.secondaryMuscles as any}
                                    selected={field.value as any}
                                    onChange={selected => field.onChange(selected)}/>
                                </div>
                            </div>
                        )}/>
                        <Controller name={'description'} control={control} render={({field}) => (
                            <div className={'flex flex-col gap-sm'}>
                                <FieldLabel optional>Descripción</FieldLabel>
                                <RichInput initialValue={field.value} onChange={field.onChange}
                                           placeholder={'Para qué sirve, variantes, cuándo usarlo…'}/>
                            </div>
                        )}/>
                    </div>
                </NumberedSection>

                <NumberedSection number={2} title={'Imágenes y videos'} description={'Lo primero que vas a ver al abrir el ejercicio.'} done={sections[1].done} headingLevel={2}>
                    <Controller name={'images'} control={control} render={({field: imagesField}) => (
                        <Controller name={'videos'} control={control} render={({field: videosField}) => (
                            <ExerciseMediaField images={imagesField.value} videos={videosField.value}
                                                onChange={({images, videos}) => {
                                                    imagesField.onChange(images);
                                                    videosField.onChange(videos);
                                                }}/>
                        )}/>
                    )}/>
                </NumberedSection>

                <NumberedSection number={3} title={'Información adicional'} description={'Lo que usás para filtrar y armar rutinas.'} done={sections[2].done} headingLevel={2}>
                    <div className={'flex flex-col gap-lg'}>
                        {statics.actions.length > 0 && (
                            <Controller name={'action'} control={control} render={({field}) => (
                                <div className={'flex flex-col gap-sm'}>
                                    <FieldLabel>Acción</FieldLabel>
                                    <SegmentedControl label={'Acción'} variant={'pill'} className={'w-fit'}
                                                      value={field.value?.name || NO_ACTION}
                                                      onChange={name => field.onChange(statics.actions.find(action => action.name === name) || null)}
                                                      options={[
                                                          {value: NO_ACTION, label: 'Sin definir'},
                                                          ...statics.actions.map(action => ({value: action.name, label: action.name})),
                                                      ]}/>
                                </div>
                            )}/>
                        )}
                        <Controller name={'modalities'} control={control} render={({field}) => (
                            <StaticChipsField multiple label={'Modalidad'} options={statics.modalities} value={field.value} onChange={field.onChange}/>
                        )}/>
                        <Controller name={'requiredEquipments'} control={control} render={({field}) => (
                            <StaticChipsField multiple label={'Equipo necesario'} options={statics.equipments} value={field.value} onChange={field.onChange}/>
                        )}/>
                        {statics.plans.length > 0 && (
                            <Controller name={'plans'} control={control} render={({field}) => (
                                <StaticChipsField multiple label={'Plan'} options={statics.plans} value={field.value} onChange={field.onChange}/>
                            )}/>
                        )}
                    </div>
                </NumberedSection>

                <NumberedSection number={4} title={'Instrucciones'} description={'Técnica, errores y notas. Todo opcional.'} done={sections[3].done} headingLevel={2}>
                    <div className={'flex flex-col gap-lg'}>
                        <Controller name={'steps'} control={control} render={({field}) => (
                            <StringListField label={'Cómo hacerlo'} value={field.value} onChange={field.onChange}
                                             itemPlaceholder={index => `Paso ${index + 1}`} addLabel={'Agregar paso'}/>
                        )}/>
                        <Controller name={'howTo.shouldDo'} control={control} render={({field}) => (
                            <StringListField label={'Claves'} value={field.value} onChange={field.onChange}
                                             itemPlaceholder={index => `Clave ${index + 1}`} addLabel={'Agregar clave'}/>
                        )}/>
                        <Controller name={'howTo.shouldNotDo'} control={control} render={({field}) => (
                            <StringListField label={'Errores comunes'} value={field.value} onChange={field.onChange}
                                             itemPlaceholder={index => `Error ${index + 1}`} addLabel={'Agregar error'}/>
                        )}/>
                        <Controller name={'observations'} control={control} render={({field}) => (
                            <StringListField label={'Observaciones'} value={field.value} onChange={field.onChange}
                                             itemPlaceholder={index => `Observación ${index + 1}`} addLabel={'Agregar observación'}/>
                        )}/>
                    </div>
                </NumberedSection>
            </div>

            <StickyActionBar>
                <div className={'mx-auto flex w-full max-w-[820px] items-center justify-between gap-md'}>
                    <Text size={'xs'} color={'subtle'}>{saveHint}</Text>
                    <div className={'flex gap-sm'}>
                        {!isMobile && <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={cancel}>Cancelar</Button>}
                        <Button type={'submit'} intent={'brand'} loading={saving}>Guardar ejercicio</Button>
                    </div>
                </div>
            </StickyActionBar>
        </form>
    );
};
