import {SignInForm} from "@consus/react-forms";
import {Alert, Text} from "@consus/react-ui";
import {Link, Navigate, useLocation} from "react-router-dom";
import {signIn} from "../authentication.actions";
import {AuthLayout} from "../AuthLayout";
import {useLoggedIn} from "../authentication.hooks";
import {PageTitle} from "../../shared/components/PageTitle";

export const SignInPage = () => {
    const location = useLocation();
    const isLoggedIn = useLoggedIn();
    const from = (location.state as any)?.from;
    const previousPath: string | undefined = from?.pathname ? `${from.pathname}${from.search || ''}` : undefined;
    const expired = !!(location.state as any)?.expired;

    if (isLoggedIn) {
        return <Navigate to={previousPath || '/'} replace/>;
    }

    const onSubmit = async ({username, password}: any) => {
        await signIn(username, password, previousPath);
    }

    return (<AuthLayout>
        <PageTitle title={'Ingresar'}/>
        {expired && (
            <div className={'mb-xlg'}>
                <Alert intent={'warning'} title={'Tu sesión venció'}>Ingresá de nuevo para seguir donde estabas.</Alert>
            </div>
        )}
        <SignInForm onSubmit={onSubmit}/>
        <Text size={'sm'} className={'text-center text-fg-muted'}>
            ¿No tenés cuenta? <Link to={'/registrarse'} className={'font-semibold text-brand-fg'}>Registrate</Link>
        </Text>
    </AuthLayout>)
};
