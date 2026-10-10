import {ErrorPage as ConsusErrorPage} from '@consus/react-ui';
import {FallbackProps} from "react-error-boundary";
import {useNavigate} from "react-router-dom";
import {MainContainer} from '../../../core/components/MainContainer';

export const ErrorPage = ({resetErrorBoundary}: FallbackProps) => {
    const navigate = useNavigate();

    const onActionClick = () => {
        navigate('/');
        resetErrorBoundary();
    }

    return (<MainContainer>
        <ConsusErrorPage onClick={onActionClick}/>
    </MainContainer>)
};
