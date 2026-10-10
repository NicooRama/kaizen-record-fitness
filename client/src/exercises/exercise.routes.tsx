import {Route} from "react-router-dom";
import {RequireAuth} from "../shared/components/router/RequireAuth";
import {lazyPage} from "../shared/lazyPage";

const ExercisePage = lazyPage(() => import("./ExercisePage"), 'ExercisePage');
const ExerciseDetailsPage = lazyPage(() => import("./ExerciseDetailsPage"), 'ExerciseDetailsPage');
const ExerciseFormPage = lazyPage(() => import("./ExerciseFormPage"), 'ExerciseFormPage');

const baseUrl = '/ejercicios';

export const exerciseRoutes = () => {
    const key = (index: number) => `ExerciseRoute-${index}`;

    return ([
        <Route key={key(1)} path={baseUrl} element={<RequireAuth><ExercisePage/></RequireAuth>}/>,
        <Route key={key(2)} path={`${baseUrl}/nuevo`} element={<RequireAuth><ExerciseFormPage/></RequireAuth>}/>,
        <Route key={key(3)} path={`${baseUrl}/:id/editar`} element={<RequireAuth><ExerciseFormPage editMode/></RequireAuth>}/>,
        <Route key={key(4)} path={`${baseUrl}/:id`} element={<RequireAuth><ExerciseDetailsPage/></RequireAuth>}/>,
    ]);
}
