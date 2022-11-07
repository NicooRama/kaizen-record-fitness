import { ExercisePage } from "./ExercisePage"
import {GuardedRoute} from "../shared/components/router/GuardedRoute";
import { ExerciseDetailsPage } from "./ExerciseDetailsPage";
import { ExerciseFormPage } from "./ExerciseFormPage";

export const exerciseRoutes = (isLoggedIn: boolean) => {
    return ([
        <GuardedRoute exact path="/ejercicios" isLoggedIn={isLoggedIn} component={ExercisePage} />,
        <GuardedRoute exact path="/ejercicios/nuevo" isLoggedIn={isLoggedIn} component={ExerciseFormPage} />,
        <GuardedRoute exact path="/ejercicios/:id/editar" isLoggedIn={isLoggedIn} component={ExerciseFormPage} componentProps={{editMode: true}} />,
        <GuardedRoute exact path="/ejercicios/:id" isLoggedIn={isLoggedIn} component={ExerciseDetailsPage} />,
    ])
}
