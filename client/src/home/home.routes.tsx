import {Route} from "react-router-dom";
import {RequireAuth} from "../shared/components/router/RequireAuth";
import {lazyPage} from "../shared/lazyPage";

const HomePage = lazyPage(() => import("./HomePage"), 'HomePage');

export const homeRoutes = () => ([
    <Route key={'HomeRoute-1'} path={'/'} element={<RequireAuth><HomePage/></RequireAuth>}/>,
]);
