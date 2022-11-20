/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {useSearchedName} from "../exercise.hooks";
import {useState} from "react";
import {useDebounce} from "../../shared/lib/@consus/react-ui-v2";

const Container = styled.div`

`

interface Props {
}

export const ExerciseFilterName = ({}: Props) => {
    const initialName = useSearchedName() as string;
    const [name, setName] = useState(initialName as string);
    const [debounceName, setDebounceName] = useDebounce<string>(name, 300)

    return (<Container>
    </Container>)
};
