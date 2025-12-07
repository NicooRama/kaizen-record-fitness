import styled from "styled-components";
import {Text} from "@consus/react-ui";

const Container = styled.div`

`

export interface PageTitleProps {
    className?: string;
    children: string;
}

export const PageTitle = ({
                              className = '',
                              children
                          }: PageTitleProps) => {
    return (
        <Text size='xlg' weight='bold' className={className}>{children}</Text>
    )
}
