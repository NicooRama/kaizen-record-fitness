import {act, fireEvent, screen, waitFor} from "@testing-library/react";
import {renderWithEssentialWrappers} from "@test/test.utils";
import {ExerciseMediaField} from "../ExerciseMediaField";
import {ExerciseService} from "../../../exercise.service";

jest.mock("../../../exercise.service", () => ({
    ExerciseService: {
        uploadMedia: jest.fn(),
        uploadImageFromUrl: jest.fn(),
    },
}));

const uploadMedia = ExerciseService.uploadMedia as jest.Mock;
const uploadImageFromUrl = ExerciseService.uploadImageFromUrl as jest.Mock;

/* jsdom no tiene ClipboardEvent: un `paste` con los datos que traería el portapapeles. */
const paste = (target: EventTarget, {file, text}: { file?: File, text?: string }) => {
    const event = new Event('paste', {bubbles: true, cancelable: true});
    Object.defineProperty(event, 'clipboardData', {
        value: {
            items: file ? [{kind: 'file', type: file.type, getAsFile: () => file}] : [],
            getData: () => text || '',
        },
    });
    act(() => {
        target.dispatchEvent(event);
    });
};

const png = () => new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47])], 'image.png', {type: 'image/png'});

describe('ExerciseMediaField', () => {
    beforeEach(() => jest.clearAllMocks());

    it('Ctrl+V con una imagen copiada la sube y la agrega, sin abrir nada antes', async () => {
        uploadMedia.mockResolvedValue({kind: 'image', storedUrl: 'https://kaizenrecord.com/storage/a.png'});
        const onChange = jest.fn();
        renderWithEssentialWrappers(<ExerciseMediaField images={[]} videos={[]} onChange={onChange}/>);

        paste(document.body, {file: png()});

        await waitFor(() => expect(onChange).toHaveBeenCalledWith({
            images: [{storedUrl: 'https://kaizenrecord.com/storage/a.png'}],
            videos: [],
        }));
        const [file] = uploadMedia.mock.calls[0];
        expect(file.type).toBe('image/png');
        expect(file.name).toMatch(/^pegada-\d+\.png$/);
    });

    it('pegar texto en un campo del formulario no sube nada', () => {
        renderWithEssentialWrappers(<>
            <input aria-label={'Nombre'}/>
            <ExerciseMediaField images={[]} videos={[]} onChange={jest.fn()}/>
        </>);

        paste(screen.getByLabelText('Nombre'), {text: 'https://example.com/a.png'});

        expect(uploadImageFromUrl).not.toHaveBeenCalled();
        expect(uploadMedia).not.toHaveBeenCalled();
    });

    it('una imagen por URL de cualquier sitio la trae el server y guarda la URL original y la del storage', async () => {
        uploadImageFromUrl.mockResolvedValue({kind: 'image', storedUrl: 'https://kaizenrecord.com/storage/b.jpg'});
        const onChange = jest.fn();
        renderWithEssentialWrappers(<ExerciseMediaField images={[]} videos={[]} onChange={onChange}/>);

        fireEvent.click(screen.getByRole('button', {name: /Subir imagen o video/}));
        fireEvent.change(screen.getByLabelText('URL'), {target: {value: 'https://i.blogs.es/foto.jpg'}});
        fireEvent.click(screen.getByRole('button', {name: 'Agregar URL'}));

        await waitFor(() => expect(onChange).toHaveBeenCalledWith({
            images: [{url: 'https://i.blogs.es/foto.jpg', storedUrl: 'https://kaizenrecord.com/storage/b.jpg'}],
            videos: [],
        }));
        expect(uploadImageFromUrl).toHaveBeenCalledWith('https://i.blogs.es/foto.jpg');
    });

    it('si la URL no es una imagen, muestra el motivo que da el server', async () => {
        uploadImageFromUrl.mockRejectedValue({response: {data: {detail: 'La URL no es una imagen'}}});
        const onChange = jest.fn();
        renderWithEssentialWrappers(<ExerciseMediaField images={[]} videos={[]} onChange={onChange}/>);

        fireEvent.click(screen.getByRole('button', {name: /Subir imagen o video/}));
        fireEvent.change(screen.getByLabelText('URL'), {target: {value: 'https://example.com/pagina'}});
        fireEvent.click(screen.getByRole('button', {name: 'Agregar URL'}));

        expect(await screen.findByRole('alert')).toHaveTextContent('La URL no es una imagen');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('un video por URL se agrega directo, sin descargarlo', () => {
        const onChange = jest.fn();
        renderWithEssentialWrappers(<ExerciseMediaField images={[]} videos={[]} onChange={onChange}/>);

        fireEvent.click(screen.getByRole('button', {name: /Subir imagen o video/}));
        fireEvent.change(screen.getByLabelText('URL'), {target: {value: 'https://www.youtube.com/watch?v=abc'}});
        fireEvent.click(screen.getByRole('button', {name: 'Agregar URL'}));

        expect(onChange).toHaveBeenCalledWith({images: [], videos: [{url: 'https://www.youtube.com/watch?v=abc'}]});
        expect(uploadImageFromUrl).not.toHaveBeenCalled();
    });

    it('cada imagen y video se puede arrastrar, y la primera imagen es la portada', () => {
        const images = [{storedUrl: 'https://kaizenrecord.com/storage/1.png'}, {storedUrl: 'https://kaizenrecord.com/storage/2.png'}];
        const onChange = jest.fn();
        renderWithEssentialWrappers(<ExerciseMediaField images={images} videos={[{url: 'https://www.youtube.com/watch?v=abc'}]} onChange={onChange}/>);

        expect(screen.getByRole('button', {name: 'Mover imagen 1'})).toBeInTheDocument();
        expect(screen.getByRole('button', {name: 'Mover imagen 2'})).toBeInTheDocument();
        expect(screen.getByRole('button', {name: 'Mover video 1'})).toBeInTheDocument();
        expect(screen.getAllByText('Portada')).toHaveLength(1);

        fireEvent.click(screen.getByRole('button', {name: 'Quitar imagen 1'}));
        expect(onChange).toHaveBeenCalledWith({images: [images[1]], videos: [{url: 'https://www.youtube.com/watch?v=abc'}]});
    });
});
