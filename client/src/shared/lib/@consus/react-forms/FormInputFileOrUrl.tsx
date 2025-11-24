import {FormInput, FormInputFile} from '@consus/react-forms';
import {mobileMediaQuery} from '@consus/react-ui';
import styled from 'styled-components';
import {getIn, useFormikContext} from "formik";

const Container = styled.div`
    display: flex;
    gap: ${({theme}: any) => theme.spacing.sm}px;
    align-items: flex-end;

    div:first-of-type {
        flex-grow: 1;
    }

    ${mobileMediaQuery} {
        span {
            &.with-children {
                width: auto;
                height: 24px;
            }
        ;

            .children {
                display: none;
            }
        ;
        }
    }
`

interface Props {
    fileName: string;
    urlName: string;
    urlLabel?: string;
    fileLabel?: string;
    accept?: string;
    maxSize?: number;
}

export const FormInputFileOrUrl = ({
                                       fileName,
                                       urlName,
                                       urlLabel = 'Url Imagen',
                                       fileLabel = 'Subir imagen',
                                       accept = 'image/*',
                                       maxSize = 4
                                   }: Props) => {
    const {values} = useFormikContext();

    return (<Container>
        <FormInput label={urlLabel}
                   name={urlName}
                   disabled={!!getIn(values, fileName)}
        />
        <FormInputFile label={fileLabel} name={fileName} maxSize={maxSize} accept={accept}/>
    </Container>)
};
