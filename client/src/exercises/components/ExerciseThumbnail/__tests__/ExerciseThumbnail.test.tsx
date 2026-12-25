import {fireEvent, render, screen, waitFor} from "@testing-library/react";
import {ExerciseThumbnail} from "../ExerciseThumbnail";

const thumbnail = (container: HTMLElement) => container.firstElementChild as HTMLElement;

describe('ExerciseThumbnail', () => {
    it('con zoomOnHover abre el panel ampliado al pasar el mouse y lo cierra al salir', async () => {
        const {container} = render(<ExerciseThumbnail src={'a.png'} alt={''} name={'Sentadilla'} zoomOnHover/>);

        fireEvent.pointerOver(thumbnail(container), {pointerType: 'mouse'});
        await waitFor(() => expect(screen.getByTestId('image-zoom')).toBeInTheDocument());
        expect(screen.getByTestId('image-zoom')).toHaveTextContent('Sentadilla');

        fireEvent.pointerOut(thumbnail(container), {relatedTarget: document.body});
        expect(screen.queryByTestId('image-zoom')).not.toBeInTheDocument();
    });

    it('sin zoomOnHover, o sin imagen, no hay zoom', async () => {
        const {container} = render(<>
            <ExerciseThumbnail src={'a.png'} alt={''}/>
            <ExerciseThumbnail alt={''} zoomOnHover/>
        </>);

        Array.from(container.children).forEach(element => fireEvent.pointerOver(element, {pointerType: 'mouse'}));

        await new Promise(resolve => setTimeout(resolve, 250));
        expect(screen.queryByTestId('image-zoom')).not.toBeInTheDocument();
    });
});
