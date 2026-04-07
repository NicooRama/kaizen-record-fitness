import styled, {css} from "styled-components";
import {FlexContainer, Text} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowTrendUp, faArrowTrendDown, faMinus} from "@fortawesome/free-solid-svg-icons";
import {NextSet} from "../../training.interface";

const nextSetConfig = {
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

const Button = styled.button<{active: boolean, nextSessionType: string}>`
    all: unset;
    cursor: pointer;
    border-radius: ${({theme}: any) => theme.borderRadius}px;
    width: 30px;
    height: 25px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({theme}: any) => theme.colors.gray?.darken};
    
    ${({active, nextSessionType}) => active && css`
        color: ${({theme}: any) => theme.colors[nextSessionType]?.dark};
        background-color: ${({theme}: any) => theme.colors[nextSessionType]?.lightest};
    `}
`

export interface NextSessionButtonProps {
    value?: NextSet;
    onChange: (value: NextSet) => void;
    className?: string;
}

export const NextSessionButton = ({value, onChange, className}: NextSessionButtonProps) => {
    return (
        <FlexContainer align={'center'} gap={'xs'} className={className}>
            <FlexContainer gap={'xxs'}>
                {Object.entries(nextSetConfig).map(([key, config]) => (
                    <Button
                        key={key}
                        type="button"
                        active={value === key}
                        nextSessionType={config.color}
                        onClick={() => {
                            onChange(key as NextSet);
                        }}
                    >
                        <FontAwesomeIcon icon={config.icon} size={'sm'}/>
                    </Button>
                ))}
            </FlexContainer>
        </FlexContainer>
    );
};
