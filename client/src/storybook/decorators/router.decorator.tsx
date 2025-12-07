import {MemoryRouter} from "react-router-dom";

export const routerDecorator = (Story) => (
    <MemoryRouter initialEntries={['/']}>
        <Story/>
    </MemoryRouter>
);
