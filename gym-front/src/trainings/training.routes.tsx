import {GuardedRoute} from "../shared/components/router/GuardedRoute";
import {TrainingPage} from "./TrainingPage";
import { TrainingFormPage } from "./TrainingFormPage";
import { TrainingDetailsPage } from "./TrainingDetailsPage";

export const trainingRoutes = (isLoggedIn: boolean) => {
    return ([
        <GuardedRoute exact path="/entrenamientos" isLoggedIn={isLoggedIn} component={TrainingPage} />,
        <GuardedRoute exact path="/entrenamientos/nuevo" isLoggedIn={isLoggedIn} component={TrainingFormPage} />,
        <GuardedRoute exact path="/entrenamientos/:id" isLoggedIn={isLoggedIn} component={TrainingPage} />,
        <GuardedRoute exact path="/entrenamientos/:id/editar" isLoggedIn={isLoggedIn} component={TrainingFormPage} componentProps={{editMode: true}} />,
        <GuardedRoute exact path="/entrenamientos/:id/detalle" isLoggedIn={isLoggedIn} component={TrainingDetailsPage} />,
    ])
}
