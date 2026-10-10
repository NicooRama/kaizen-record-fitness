import {useParams} from "react-router-dom";
import {EmptyState, PageContainer, SkeletonSquare, SkeletonText} from "@consus/react-ui";
import {useRoutine, useSaveRoutine} from "./routine.hooks";
import {useExercises} from "../exercises/exercise.hooks";
import {RoutineForm} from "./components/RoutineForm/RoutineForm";
import {PageTitle} from "../shared/components/PageTitle";

interface Props {
    editMode?: boolean;
}

export const RoutineFormPage = ({editMode = false}: Props) => {
    const {id} = useParams();
    const [routine, loadingRoutine] = useRoutine(editMode ? id : undefined);
    const [exercises] = useExercises();
    const [saveRoutine, saving] = useSaveRoutine();

    // El formulario se monta con los datos ya cargados: los valores iniciales
    // (y el editor de texto enriquecido) se toman una sola vez.
    if (loadingRoutine) {
        return (
            <PageContainer>
                <div className={'mx-auto flex w-full max-w-[820px] flex-col gap-lg py-xlg'}>
                    <SkeletonText size={'lg'} width={'40%'}/>
                    <SkeletonSquare width={'100%'} height={420}/>
                </div>
            </PageContainer>
        );
    }

    if (editMode && !routine) {
        return <PageContainer className={'py-xlg'}><EmptyState title={'No encontramos la rutina'}/></PageContainer>;
    }

    return (
        <PageContainer rhythm={'none'} className={'flex flex-1 flex-col'}>
            <PageTitle title={editMode ? `Editar ${routine?.name || 'rutina'}` : 'Nueva rutina'}/>
            <RoutineForm key={routine?._id || 'new'} routine={routine} exercises={exercises} onSubmit={saveRoutine} saving={saving}/>
        </PageContainer>
    );
};
