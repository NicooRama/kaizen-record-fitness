import {Link} from "react-router-dom";

interface Props {
    to: string;
    children: string;
}

/** El "‹ Ejercicios" de arriba del título: vuelve al listado del que sale la pantalla. */
export const BackLink = ({to, children}: Props) => (
    <Link to={to} className={'w-fit text-xs font-semibold text-brand-fg no-underline hover:underline'}>
        ‹ {children}
    </Link>
);
