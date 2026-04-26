import {GuardedRoute} from "../shared/components/router/GuardedRoute";
import {TrainingPage} from "./TrainingPage";
import { TrainingFormPage } from "./TrainingFormPage";
import { TrainingDetailsPage } from "./TrainingDetailsPage";
import {TracingTrainingPage} from "./TracingTrainingPage";
import {TrainingExerciseHistoryPage} from "./TrainingExerciseHistoryPage";
import {NewTracingTrainingPage} from "./NewTracingTrainingPage";

export const trainingRoutes = (isLoggedIn: boolean) => {
    return ([
        <GuardedRoute exact path="/entrenamientos" isLoggedIn={isLoggedIn} component={TrainingPage} />,
        <GuardedRoute exact path="/entrenamientos/ejercicios/:baseId" isLoggedIn={isLoggedIn} component={TrainingExerciseHistoryPage} />,
        <GuardedRoute exact path="/entrenamientos/nuevo" isLoggedIn={isLoggedIn} component={TrainingFormPage} />,
        <GuardedRoute exact path="/entrenamientos/:id" isLoggedIn={isLoggedIn} component={TrainingPage} />,
        <GuardedRoute exact path="/entrenamientos/:id/seguimiento" isLoggedIn={isLoggedIn} component={TracingTrainingPage} />,
        <GuardedRoute exact path="/entrenamientos/:id/seguimiento-nuevo" isLoggedIn={isLoggedIn} component={NewTracingTrainingPage} />,
        <GuardedRoute exact path="/entrenamientos/:id/detalle" isLoggedIn={isLoggedIn} component={TrainingDetailsPage} />,
    ])
}
