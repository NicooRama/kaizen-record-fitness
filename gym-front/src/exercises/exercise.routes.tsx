import { ExercisePage } from "./ExercisePage"
import {GuardedRoute} from "../shared/components/router/GuardedRoute";
import { ExerciseDetailsPage } from "./ExerciseDetailsPage";

export const exerciseRoutes = (isLoggedIn: boolean) => {
    return ([
        <GuardedRoute exact path="/ejercicios" isLoggedIn={isLoggedIn} component={ExercisePage} />,
        <GuardedRoute exact path="/ejercicios/:id" isLoggedIn={isLoggedIn} component={ExerciseDetailsPage} />
    ])
}
