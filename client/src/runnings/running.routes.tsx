import {GuardedRoute} from "../shared/components/router/GuardedRoute";
import {RunningPage} from "./RunningPage";
import { RunningFormPage } from "./RunningFormPage";
import { RunningDetailsPage } from "./RunningDetailsPage";

export const runningRoutes = (isLoggedIn: boolean) => {
    const key = (index : number) => `RunningRoute-${index}`;

    return ([
        <GuardedRoute key={key(1)} exact path="/corridas" isLoggedIn={isLoggedIn} component={RunningPage} />,
        <GuardedRoute key={key(2)} exact path="/corridas/nueva" isLoggedIn={isLoggedIn} component={RunningFormPage} />,
        <GuardedRoute key={key(3)} exact path="/corridas/:id" isLoggedIn={isLoggedIn} component={RunningPage} />,
        <GuardedRoute key={key(4)} exact path="/corridas/:id/editar" isLoggedIn={isLoggedIn} component={RunningFormPage} />,
        <GuardedRoute key={key(5)} exact path="/corridas/:id/detalle" isLoggedIn={isLoggedIn} component={RunningDetailsPage} />,
    ])
}
