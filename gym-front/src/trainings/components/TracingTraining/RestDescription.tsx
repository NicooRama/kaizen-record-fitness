/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Text} from "@consus/react-ui-v2";

interface Props {
    rest?: number
}

export const RestDescription = ({rest}: Props) => {
    return rest ?
    <Text size={'sm'} tag={'span' as any}>Descansa <Text size={'sm'} weight={'semiBold'}
                                                         tag={'span' as any}>{rest} segundos</Text> entre
        series</Text> : <></>

};
