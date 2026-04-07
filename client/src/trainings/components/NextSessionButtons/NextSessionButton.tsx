import styled, {css} from "styled-components";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowTrendUp, faArrowTrendDown, faMinus} from "@fortawesome/free-solid-svg-icons";
import {NextSet} from "../../training.interface";

export const nextSetConfig = {
    [NextSet.increase]: {
        icon: faArrowTrendUp,
        color: 'success',
        label: 'Aumentar',
    },
    [NextSet.decrease]: {
        icon: faArrowTrendDown,
        color: 'error',
        label: 'Disminuir',
    },
    [NextSet.keep]: {
        icon: faMinus,
        color: 'warn',
        label: 'Mantener',
    },
} as const;

const Button = styled.button<{ active: boolean, nextSessionType: string }>`
    all: unset;
    cursor: pointer;
    border-radius: ${({theme}: any) => theme.borderRadius}px;
    width: 30px;
    height: 25px;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    color: ${({theme}: any) => theme.colors.gray?.darken};

    ${({active, nextSessionType}) => active && css`
        color: ${({theme}: any) => theme.colors[nextSessionType]?.dark};
        background-color: ${({theme}: any) => theme.colors[nextSessionType]?.lightest};
    `}
`;

export interface NextSessionButtonProps {
    type: NextSet;
    active: boolean;
    onClick: () => void;
    className?: string;
}

export const NextSessionButton = ({type, active, onClick, className}: NextSessionButtonProps) => {
    const config = nextSetConfig[type];

    return (
        <Button
            type="button"
            active={active}
            nextSessionType={config.color}
            onClick={onClick}
            className={className}
        >
            <FontAwesomeIcon icon={config.icon} size={'sm'}/>
        </Button>
    );
};
