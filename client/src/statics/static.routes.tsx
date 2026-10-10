import {Route} from "react-router-dom";
import {RequireAdmin} from "../shared/components/router/RequireAdmin";
import {lazyPage} from "../shared/lazyPage";

const StaticsPage = lazyPage(() => import("./StaticsPage"), 'StaticsPage');

export const staticRoutes = () => ([
    <Route key={'StaticRoute-1'} path={'/estaticos'} element={<RequireAdmin><StaticsPage/></RequireAdmin>}/>,
]);
