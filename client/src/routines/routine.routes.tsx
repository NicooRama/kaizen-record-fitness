import {GuardedRoute} from "../shared/components/router/GuardedRoute";
import {RoutinePage} from "./RoutinePage";
import { RoutineFormPage } from "./RoutineFormPage";
import { RoutineDetailsPage } from "./RoutineDetailsPage";

export const routineRoutes = (isLoggedIn: boolean) => {
    return ([
        <GuardedRoute exact path="/rutinas" isLoggedIn={isLoggedIn} component={RoutinePage} />,
        <GuardedRoute exact path="/rutinas/nuevo" isLoggedIn={isLoggedIn} component={RoutineFormPage} />,
        <GuardedRoute exact path="/rutinas/:id" isLoggedIn={isLoggedIn} component={RoutinePage} />,
        <GuardedRoute exact path="/rutinas/:id/editar" isLoggedIn={isLoggedIn} component={RoutineFormPage} componentProps={{editMode: true}} />,
        <GuardedRoute exact path="/rutinas/:id/detalle" isLoggedIn={isLoggedIn} component={RoutineDetailsPage} />,
    ])
}
