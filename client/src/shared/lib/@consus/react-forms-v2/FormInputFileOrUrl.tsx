/** @jsxImportSource @emotion/react */
import {FormInput, FormInputFile} from '@consus/react-forms-v2';
import {mobileMediaQuery} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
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
}

export const FormInputFileOrUrl = ({
                                       fileName,
                                       urlName,
                                       urlLabel = 'Url Imagen',
                                       fileLabel = 'Subir imagen',
                                   }: Props) => {
    const {values} = useFormikContext();

    return (<Container>
        <FormInput label={urlLabel}
                   name={urlName}
                   disabled={!!getIn(values, fileName)}
        />
        <FormInputFile label={fileLabel} name={fileName} maxSize={4}/>
    </Container>)
};
