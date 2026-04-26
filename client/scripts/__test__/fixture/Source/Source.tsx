import {useState} from "react";
import styled from "styled-components";
import {FlexContainer, Text} from "@consus/react-ui";

export interface SourceProps {
    title: string;
    items: string[];
}

const Wrapper = styled.div`
    padding: 8px;
`;

const Header = styled.div`
    font-weight: bold;
`;

const ItemRow = styled.div`
    display: flex;
    gap: 4px;
`;

export const Source = ({title, items}: SourceProps) => {
    const [open, setOpen] = useState(true);
    const count = items.length;

    return (
        <Wrapper>
            <Header onClick={() => setOpen(!open)}>
                <Text>{title}</Text>
                <Text>({count})</Text>
            </Header>
            {open && (
                <FlexContainer direction="column">
                    {items.map((item, idx) => (
                        <ItemRow key={idx}>
                            <Text>{item}</Text>
                        </ItemRow>
                    ))}
                </FlexContainer>
            )}
        </Wrapper>
    );
};
