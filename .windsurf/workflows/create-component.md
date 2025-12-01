---
description: Creates a component
auto_execution_mode: 1
---

Create a component with the provided name inside a folder with the same name.  Also use a template to the component code.
For example, if the component name is Foo, you should create.
- Foo/Foo.tsx

The template should be:


import styled from "styled-components";

const Container = styled.div`
    
`

export interface FooProps {
    className?: string:
}

export const FooProps = ({
    className = ''
}: FooProps) => {
    return (
        <Container>

        </Container>
    )
}