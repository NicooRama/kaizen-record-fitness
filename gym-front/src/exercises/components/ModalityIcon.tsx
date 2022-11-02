/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {faDumbbell, faHome} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCircle} from "@fortawesome/free-regular-svg-icons";

const Container = styled.div`

`

interface Props {
    name: string
}

const nameIconMap = new Map<string, any>([
    [
        "Hogar", faHome
    ],
    [
        "Gimnasio", faDumbbell
    ],
    [
        "Sin nada de equipamiento", faCircle
    ]
])

export const ModalityIcon = ({name}: Props) => {
    return (<FontAwesomeIcon icon={nameIconMap.get(name)} title={name} />)
};
