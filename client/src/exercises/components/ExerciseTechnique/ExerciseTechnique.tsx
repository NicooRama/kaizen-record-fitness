import {Button, Card, Heading, Text} from "@consus/react-ui";
import {useNavigate} from "react-router-dom";
import {Exercise} from "../../exercise.interface";
import {ExerciseMediaGallery} from "./ExerciseMediaGallery";
import {hasTechnique} from "../../exercise.utils";

interface Props {
    exercise: Exercise;
    showMedia?: boolean;
}

const filled = (values: string[] = []) => values.filter(value => value.trim());

const ItemList = ({title, items, mark, markClassName}: { title: string, items: string[], mark: string, markClassName: string }) => (
    <Card padding={'lg'}>
        <div className={'flex flex-col gap-md'}>
            <Heading level={2} size={'sm'}>{title}</Heading>
            <ul className={'m-0 flex list-none flex-col gap-sm p-0'}>
                {items.map((item, index) => (
                    <li key={index} className={'flex items-start gap-sm'}>
                        <span aria-hidden={true} className={`flex-none text-sm font-bold ${markClassName}`}>{mark}</span>
                        <Text size={'sm'} leading={'snug'}>{item}</Text>
                    </li>
                ))}
            </ul>
        </div>
    </Card>
);

/**
 * La técnica: imágenes y videos, los pasos numerados, las claves (✓) y los
 * errores comunes (✕). Las tarjetas vacías no se muestran.
 */
export const ExerciseTechnique = ({exercise, showMedia = true}: Props) => {
    const navigate = useNavigate();
    const steps = filled(exercise.steps);
    const shouldDo = filled(exercise.howTo?.shouldDo);
    const shouldNotDo = filled(exercise.howTo?.shouldNotDo);

    return (
        <div className={'flex min-w-0 flex-col gap-lg'}>
            {showMedia && <ExerciseMediaGallery exercise={exercise}/>}

            {steps.length > 0 && (
                <Card padding={'lg'}>
                    <div className={'flex flex-col gap-lg'}>
                        <Heading level={2} size={'sm'}>Cómo hacerlo</Heading>
                        <ol className={'m-0 flex list-none flex-col gap-md p-0'}>
                            {steps.map((step, index) => (
                                <li key={index} className={'flex items-start gap-md'}>
                                    <span aria-hidden={true}
                                          className={'flex size-[22px] flex-none items-center justify-center rounded-full bg-brand-soft text-xxs font-bold text-brand-fg'}>
                                        {index + 1}
                                    </span>
                                    <Text size={'sm'} leading={'snug'} pretty>{step}</Text>
                                </li>
                            ))}
                        </ol>
                    </div>
                </Card>
            )}

            {(shouldDo.length > 0 || shouldNotDo.length > 0) && (
                <div className={'grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-lg'}>
                    {shouldDo.length > 0 && <ItemList title={'Claves'} items={shouldDo} mark={'✓'} markClassName={'text-success-fg'}/>}
                    {shouldNotDo.length > 0 && <ItemList title={'Errores comunes'} items={shouldNotDo} mark={'✕'} markClassName={'text-danger-fg'}/>}
                </div>
            )}

            {/* Un vacío chico: un bloque grande punteado pesaba más que el contenido real de la página. */}
            {!hasTechnique(exercise) && (
                <Card padding={'lg'}>
                    <div className={'flex flex-wrap items-center justify-between gap-md'}>
                        <div className={'flex min-w-0 flex-col gap-xxs'}>
                            <Heading level={2} size={'sm'}>Cómo hacerlo</Heading>
                            <Text size={'sm'} color={'subtle'}>Todavía no tiene pasos ni errores comunes.</Text>
                        </div>
                        <Button variant={'outline'} intent={'neutral'} size={'sm'}
                                onClick={() => navigate(`/ejercicios/${exercise._id}/editar`)}>Agregar instrucciones</Button>
                    </div>
                </Card>
            )}
        </div>
    );
};
