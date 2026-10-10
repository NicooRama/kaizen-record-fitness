import {Route} from "react-router-dom";
import {RequireAuth} from "../shared/components/router/RequireAuth";
import {lazyPage} from "../shared/lazyPage";

const TrainingPage = lazyPage(() => import("./TrainingPage"), 'TrainingPage');
const TrainingFormPage = lazyPage(() => import("./TrainingFormPage"), 'TrainingFormPage');
const TrainingDetailsPage = lazyPage(() => import("./TrainingDetailsPage"), 'TrainingDetailsPage');
const TrainingDayPage = lazyPage(() => import("./TrainingDayPage"), 'TrainingDayPage');

const baseUrl = '/entrenamientos';

export const trainingRoutes = () => {
    const key = (index: number) => `TrainingRoute-${index}`;

    return ([
        <Route key={key(1)} path={baseUrl} element={<RequireAuth><TrainingPage/></RequireAuth>}/>,
        <Route key={key(2)} path={`${baseUrl}/nuevo`} element={<RequireAuth><TrainingFormPage/></RequireAuth>}/>,
        <Route key={key(3)} path={`${baseUrl}/:id/dias/:dayIndex`} element={<RequireAuth><TrainingDayPage/></RequireAuth>}/>,
        <Route key={key(4)} path={`${baseUrl}/:id`} element={<RequireAuth><TrainingDetailsPage/></RequireAuth>}/>,
    ]);
}
