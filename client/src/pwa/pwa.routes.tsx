import {Route} from "react-router-dom";
import {lazyPage} from "../shared/lazyPage";

const InstallPage = lazyPage(() => import("./InstallPage"), 'InstallPage');

export const pwaRoutes = () => ([
    <Route key={'PwaRoute-1'} path={'/instalar'} element={<InstallPage/>}/>,
]);
