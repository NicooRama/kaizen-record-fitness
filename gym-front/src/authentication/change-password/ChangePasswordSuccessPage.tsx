/** @jsxImportSource @emotion/react */
import {ChangePasswordSuccessPage as ChangePasswordSuccess} from '@consus/react-forms-v2';
import { useHistory, useLocation } from 'react-router-dom';
import {LocationDescriptorObject} from "history";
import { Container } from '@consus/react-ui-v2';

interface Props {
}

export const ChangePasswordSuccessPage = ({}: Props) => {
    const location: LocationDescriptorObject<{message: string}> = useLocation();
    const history = useHistory();

    const onClick = () => history.push('/ingresar');

    return (<Container>
        <ChangePasswordSuccess message={location?.state?.message as string} onLoginClick={onClick}/>
    </Container>)
};
