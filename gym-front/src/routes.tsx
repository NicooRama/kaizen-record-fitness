import React from 'react';
import {Route, Switch} from "react-router-dom";
import {HomePage} from "./home/HomePage";
import { staticRoutes } from './statics/static.routes';
import {authenticationRoutes} from "./authentication/authentication.routes";

export const Routes = () => {
    return (
        <main>
            <Switch>
                <Route exact path={['', '/']} component={HomePage}/>
                {staticRoutes()}
                {authenticationRoutes()}
            </Switch>
        </main>
    )
}
