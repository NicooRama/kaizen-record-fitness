import {SignUpForm} from "@consus/react-forms";
import {Text} from "@consus/react-ui";
import {Link} from "react-router-dom";
import {signUp} from "../authentication.actions";
import {AuthLayout} from "../AuthLayout";
import {PageTitle} from "../../shared/components/PageTitle";

export const SignUpPage = () => {
    const onSubmit = async ({username, password}: any) => {
        await signUp(username, password)
    }

    return (<AuthLayout>
        <PageTitle title={'Registrarse'}/>
        <SignUpForm onSubmit={onSubmit}/>
        <Text size={'sm'} className={'text-center text-fg-muted'}>
            ¿Ya tenés cuenta? <Link to={'/ingresar'} className={'font-semibold text-brand-fg'}>Ingresá</Link>
        </Text>
    </AuthLayout>)
};
