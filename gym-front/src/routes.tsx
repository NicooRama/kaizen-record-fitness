import React from 'react';
import {Route, Switch} from "react-router-dom";
import {HomePage} from "./home/HomePage";
import { staticRoutes } from './statics/static.routes';
import {authenticationRoutes} from "./authentication/authentication.routes";
import { exerciseRoutes } from './exercises/exercise.routes';
import {useLoggedIn} from "./authentication/authentication.hooks";
import { routineRoutes } from './routines/routine.routes';
import { trainingRoutes } from './trainings/training.routes';

export const Routes = () => {
    const isLoggedIn = useLoggedIn();

    return (
        <main>
            <Switch>
                <Route exact path={['', '/']} component={HomePage}/>
                {staticRoutes()}
                {authenticationRoutes()}
                {exerciseRoutes(isLoggedIn)}
                {routineRoutes(isLoggedIn)}
                {trainingRoutes(isLoggedIn)}
            </Switch>
        </main>
    )
}
