import React from 'react';
import {Sidebar, useActiveSidebarButton} from '@consus/react-ui-v2';
import {useLocation} from 'react-router-dom';
import {useIsAdmin, useLoggedIn} from '../authentication/authentication.hooks';

export const FitnessSidebar = () => {
    const {pathname} = useLocation();
    const isLoggedIn = useLoggedIn();
    const isAdmin = useIsAdmin();

    const sections = [
        {
            title: 'Información',
            buttons: [
                {
                    id: 'exercises',
                    to: '/ejercicios',
                    label: 'Ejercicios',
                    icon: {viewBox: '', path: ''},
                    mustLogged: true,
                },
            ]
        },
    ]

    if (isAdmin) {
        sections.push({
            title: 'Backoffice',
            buttons: [
                {
                    id: 'statics',
                    to: '/estaticos',
                    label: 'Estáticos',
                    icon: {viewBox: '', path: ''},
                    mustLogged: true,
                },
            ]
        })
    }

    const buttons = sections.map((section) => section.buttons).reduce((accum, actual) => [...accum, ...actual], []);

    const homeButton = buttons.find(button => button.id === 'home');

    const active = useActiveSidebarButton(buttons);

    const getActive = () => pathname === "/" ? homeButton?.id : active;

    return (
        <Sidebar sections={sections}
                 signInLink={"/ingresar"}
                 signUpLink={"/registrarse"}
                 logoutLink={"/salir"}
                 active={getActive()}
                 isLoggedIn={isLoggedIn}/>
    )
}
