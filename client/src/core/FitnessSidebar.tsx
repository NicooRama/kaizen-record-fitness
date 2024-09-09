import React from 'react';
import {fontAwesomeToIcon, icons, Sidebar, useActiveSidebarButton} from '@consus/react-ui';
import {useLocation} from 'react-router-dom';
import {useIsAdmin, useLoggedIn} from '../authentication/authentication.hooks';
import {faPlus} from "@fortawesome/free-solid-svg-icons";

const exercisesId = 'exercises';
const routinesId = 'routines';
const trainingsId = 'trainings';
const runningsId = 'runnings';

const newEntityButtonMap = new Map([[
    exercisesId, {
        id: 'newExercise',
        label: 'Nuevo ejercicio',
        to: "/ejercicios/nuevo",
        icon: fontAwesomeToIcon(faPlus),
        type: 'link'
    },
],
    [
        routinesId, {
        id: 'newRoutine',
        label: 'Nueva rutina',
        to: "/rutinas/nuevo",
        icon: fontAwesomeToIcon(faPlus),
        type: 'link'
    }
    ],
    [
        trainingsId, {
        id: 'newTraining',
        label: 'Nuevo entrenamiento',
        to: "/entrenamientos/nuevo",
        icon: fontAwesomeToIcon(faPlus),
        type: 'link'
    },
    ],
    [
        runningsId, {
        id: 'newRunning',
        label: 'Nueva corrida',
        to: "/corridas/nueva",
        icon: fontAwesomeToIcon(faPlus),
        type: 'link'
    }
    ]
])

export const FitnessSidebar = () => {
    const {pathname} = useLocation();
    const isLoggedIn = useLoggedIn();
    const isAdmin = useIsAdmin();


    const sections = [
        {
            title: '',
            buttons: [
                {
                    id: 'home',
                    to: '/',
                    label: 'Inicio',
                    icon: {viewBox: '', path: ''},
                    mustLogged: true,
                },
            ]
        },
        {
            title: 'Seguimiento',
            buttons: [
                {
                    id: trainingsId,
                    to: '/entrenamientos',
                    label: 'Entrenamientos',
                    icon: {viewBox: '', path: ''},
                    mustLogged: true,
                },
                {
                    id: runningsId,
                    to: '/corridas',
                    label: 'Corridas',
                    icon: {viewBox: '', path: ''},
                    mustLogged: true,
                }
            ]
        },
        {
            title: 'Información',
            buttons: [
                {
                    id: exercisesId,
                    to: '/ejercicios',
                    label: 'Ejercicios',
                    icon: {viewBox: '', path: ''},
                    mustLogged: true,
                },
                {
                    id: routinesId,
                    to: '/rutinas',
                    label: 'Rutinas',
                    icon: {viewBox: '', path: ''},
                    mustLogged: true,
                },
            ]
        },
    ];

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

    const activeId = useActiveSidebarButton(buttons.reverse());

    const loggedOutButtons = [
        {
            id: 'signIn',
            label: 'Acceder',
            to: "/ingresar",
            type: 'link',
            icon: icons.user,
        },
        {
            id: 'signUp',
            label: 'Registrarse',
            to: "/registrarse",
            type: 'link',
            icon: icons.signUp,
        },
    ]

    const logoutButton = {
        id: 'logout',
        label: 'Salir',
        to: "/salir",
        type: 'link',
        icon: icons.logout
    };

    const loggedInButtons = [logoutButton];

    const newButton = newEntityButtonMap.get(activeId as string);

    if (newButton) {
        loggedInButtons.unshift(newButton)
    }

    const topButtons = (!isLoggedIn ? loggedOutButtons : loggedInButtons);

    return (
        <Sidebar sections={sections}
                 topButtons={topButtons}
                 active={activeId}
                 isLoggedIn={isLoggedIn}/>
    )
}
