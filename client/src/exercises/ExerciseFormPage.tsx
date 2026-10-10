import {useParams} from "react-router-dom";
import {EmptyState, PageContainer, SkeletonSquare, SkeletonText} from "@consus/react-ui";
import {useExercise, useSaveExercise} from "./exercise.hooks";
import {useStatics} from "../statics/static.hooks";
import {ExerciseForm} from "./components/ExerciseForm/ExerciseForm";
import {PageTitle} from "../shared/components/PageTitle";

interface Props {
    editMode?: boolean;
}

const FormSkeleton = () => (
    <div className={'mx-auto flex w-full max-w-[820px] flex-col gap-lg py-xlg'}>
        <SkeletonText size={'lg'} width={'40%'}/>
        <SkeletonSquare width={'100%'} height={420}/>
        <SkeletonSquare width={'100%'} height={240}/>
    </div>
);

export const ExerciseFormPage = ({editMode = false}: Props) => {
    const {id} = useParams();
    const [exercise, loadingExercise] = useExercise(editMode ? id : undefined);
    const [statics, loadingStatics] = useStatics();
    const [saveExercise, saving] = useSaveExercise();

    // El formulario se monta recién con los datos: el editor de texto
    // enriquecido toma su valor inicial una sola vez.
    if (loadingStatics || loadingExercise) {
        return <PageContainer><FormSkeleton/></PageContainer>;
    }

    if (editMode && !exercise) {
        return <PageContainer className={'py-xlg'}><EmptyState title={'No encontramos el ejercicio'}/></PageContainer>;
    }

    return (
        <PageContainer rhythm={'none'} className={'flex flex-1 flex-col'}>
            <PageTitle title={editMode ? `Editar ${exercise?.name || 'ejercicio'}` : 'Nuevo ejercicio'}/>
            <ExerciseForm key={exercise?._id || 'new'} exercise={exercise} statics={statics} onSubmit={saveExercise} saving={saving}/>
        </PageContainer>
    );
};
