/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {fontAwesomeToIcon, Icon, ThemeColorIndex} from "@consus/react-ui-v2";
import {NextSet} from "../training.utils";

const Container = styled.div`

`

interface Props {
    icon: any;
    color: ThemeColorIndex;
    text: string;
}

export const NextTimeIcon = ({
    icon,
    color,
    text,
                             }: Props) => {
    return (<Icon icon={fontAwesomeToIcon(icon)}
                  color={color}
                  width={16}
                  height={16}
                  title={`La próxima vez que hagas este ejercicio ${text.toLowerCase()} el peso`}
    />)
};
