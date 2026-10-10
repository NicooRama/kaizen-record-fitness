import {Route} from "react-router-dom";
import {RequireAuth} from "../shared/components/router/RequireAuth";
import {lazyPage} from "../shared/lazyPage";

const RoutinePage = lazyPage(() => import("./RoutinePage"), 'RoutinePage');
const RoutineDetailsPage = lazyPage(() => import("./RoutineDetailsPage"), 'RoutineDetailsPage');
const RoutineFormPage = lazyPage(() => import("./RoutineFormPage"), 'RoutineFormPage');

const baseUrl = '/rutinas';

export const routineRoutes = () => {
    const key = (index: number) => `RoutineRoute-${index}`;

    return ([
        <Route key={key(1)} path={baseUrl} element={<RequireAuth><RoutinePage/></RequireAuth>}/>,
        <Route key={key(2)} path={`${baseUrl}/nueva`} element={<RequireAuth><RoutineFormPage/></RequireAuth>}/>,
        <Route key={key(3)} path={`${baseUrl}/:id/editar`} element={<RequireAuth><RoutineFormPage editMode/></RequireAuth>}/>,
        <Route key={key(4)} path={`${baseUrl}/:id`} element={<RequireAuth><RoutineDetailsPage/></RequireAuth>}/>,
    ]);
}
