import { Route } from "react-router-dom"
import { StaticPage } from "./StaticPage"

export const staticRoutes = () => {
    return ([
        <Route exact path={'/estaticos'} component={StaticPage} />,
        <Route path={'/estaticos/nuevo'} render={() => <StaticPage formView={true} />} />,
        <Route path={'/estaticos/:id'} component={StaticPage} />,
    ])
}
