import {GuardedRoute} from "../shared/components/router/GuardedRoute";
import {RoutinePage} from "./RoutinePage";
import {FormMode, RoutineFormPage} from "./RoutineFormPage";
import { RoutineDetailsPage } from "./RoutineDetailsPage";

export const routineRoutes = (isLoggedIn: boolean) => {
    return ([
        <GuardedRoute exact path="/rutinas" isLoggedIn={isLoggedIn} component={RoutinePage} />,
        <GuardedRoute exact path="/rutinas/nuevo" isLoggedIn={isLoggedIn} component={RoutineFormPage} componentProps={{mode: FormMode.CREATE}}/>,
        <GuardedRoute exact path="/rutinas/:id" isLoggedIn={isLoggedIn} component={RoutinePage} />,
        <GuardedRoute exact path="/rutinas/:id/editar" isLoggedIn={isLoggedIn} component={RoutineFormPage} componentProps={{mode: FormMode.EDIT}} />,
        <GuardedRoute exact path="/rutinas/:id/copiar" isLoggedIn={isLoggedIn} component={RoutineFormPage} componentProps={{mode: FormMode.COPY}} />,
        <GuardedRoute exact path="/rutinas/:id/detalle" isLoggedIn={isLoggedIn} component={RoutineDetailsPage} />,
    ])
}
