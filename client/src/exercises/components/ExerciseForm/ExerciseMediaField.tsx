import {useRef, useState} from "react";
import {Badge, Button, Input, Modal, SegmentedControl, Text, VideoFrame} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faXmark} from "@fortawesome/free-solid-svg-icons";
import {Media} from "../../exercise.interface";
import {mediaSrc} from "../../exercise.utils";
import {isVideoFile, isVideoUrl, readAsDataUrl} from "../../../shared/utils/file.utils";
import {ExerciseThumbnail} from "../ExerciseThumbnail/ExerciseThumbnail";

interface Props {
    images: Media[];
    videos: Media[];
    onChange: (media: { images: Media[], videos: Media[] }) => void;
}

/**
 * El body viaja en base64 y el deploy de Vercel corta los pedidos de más de
 * ~4,5 MB. Un archivo más grande que esto conviene subirlo por URL.
 */
const MAX_FILE_BYTES = 4 * 1024 * 1024;

type MediaKind = 'image' | 'video';

const tileClassName = 'relative aspect-[3/4] overflow-hidden rounded-lg border border-line-muted bg-surface-sunken';

const RemoveButton = ({onClick, label}: { onClick: () => void, label: string }) => (
    <button type={'button'} onClick={onClick} aria-label={label}
            className={'absolute top-sm right-sm z-10 flex size-[28px] cursor-pointer items-center justify-center rounded-full border-0 bg-inverse/70 text-fg-inverse'}>
        <FontAwesomeIcon icon={faXmark}/>
    </button>
);

const VideoPreview = ({media}: { media: Media }) => {
    const src = mediaSrc(media);
    if (!src) return null;
    if (media.file || /\.(mp4|webm|mov)(\?|$)/i.test(src)) {
        return <video src={src} className={'size-full object-cover'} muted controls/>;
    }
    return <VideoFrame videoUrl={src} className={'size-full'}/>;
};

/**
 * Imágenes y videos del ejercicio (sección 2 del formulario): una grilla de
 * miniaturas, la primera imagen marcada como portada, y una tarjeta para subir
 * un archivo o pegar una URL.
 */
export const ExerciseMediaField = ({images, videos, onChange}: Props) => {
    const fileInput = useRef<HTMLInputElement>(null);
    const [adding, setAdding] = useState(false);
    const [url, setUrl] = useState('');
    const [urlKind, setUrlKind] = useState<MediaKind>('image');
    const [error, setError] = useState<string>();

    const add = (kind: MediaKind, media: Media) => onChange(kind === 'image'
        ? {images: [...images, media], videos}
        : {images, videos: [...videos, media]});

    const closeModal = () => {
        setAdding(false);
        setUrl('');
        setUrlKind('image');
        setError(undefined);
    };

    const onFileSelected = async (file?: File) => {
        if (!file) return;
        if (file.size > MAX_FILE_BYTES) {
            setError('El archivo pesa más de 4 MB. Subilo a otro sitio y pegá la URL.');
            return;
        }
        add(isVideoFile(file) ? 'video' : 'image', {file: await readAsDataUrl(file)});
        closeModal();
    };

    const onAddUrl = () => {
        const trimmed = url.trim();
        if (!/^https?:\/\//i.test(trimmed)) {
            setError('Pegá una URL que empiece con http:// o https://');
            return;
        }
        add(urlKind, {url: trimmed});
        closeModal();
    };

    return (
        <div className={'grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-md'}>
            {images.map((image, index) => (
                <div key={`image-${index}`} className={tileClassName}>
                    <ExerciseThumbnail src={mediaSrc(image)} alt={`Imagen ${index + 1}`} className={'size-full'}/>
                    <RemoveButton label={`Quitar imagen ${index + 1}`}
                                  onClick={() => onChange({images: images.filter((_, i) => i !== index), videos})}/>
                    {index === 0 && (
                        <Badge intent={'brand'} variant={'solid'} size={'xs'} shape={'rounded'}
                               className={'absolute bottom-md left-1/2 -translate-x-1/2'}>Portada</Badge>
                    )}
                </div>
            ))}
            {videos.map((video, index) => (
                <div key={`video-${index}`} className={tileClassName}>
                    <VideoPreview media={video}/>
                    <RemoveButton label={`Quitar video ${index + 1}`}
                                  onClick={() => onChange({images, videos: videos.filter((_, i) => i !== index)})}/>
                </div>
            ))}
            <button type={'button'} onClick={() => setAdding(true)}
                    className={'flex aspect-[3/4] cursor-pointer flex-col items-center justify-center gap-sm rounded-lg border-[1.5px] border-dashed border-line-strong bg-transparent p-md text-center hover:bg-surface-sunken'}>
                <span aria-hidden={true} className={'text-xlg leading-none text-brand-fg'}>+</span>
                <Text tag={'span'} size={'xs'} weight={'semiBold'}>Subir imagen o video</Text>
                <Text tag={'span'} size={'xxs'} color={'subtle'}>o pegá una URL</Text>
            </button>

            <Modal open={adding} onClose={closeModal} size={'sm'} title={'Agregar imagen o video'}
                   footer={<>
                       <Button type={'button'} variant={'ghost'} intent={'neutral'} onClick={closeModal}>Cancelar</Button>
                       <Button type={'button'} intent={'brand'} onClick={onAddUrl} disabled={!url.trim()}>Agregar URL</Button>
                   </>}>
                <div className={'flex flex-col gap-lg'}>
                    <input ref={fileInput} type={'file'} accept={'image/*,video/*'} className={'hidden'}
                           onChange={event => onFileSelected(event.target.files?.[0])}/>
                    <Button type={'button'} variant={'outline'} intent={'neutral'} fullWidth onClick={() => fileInput.current?.click()}>
                        Elegir un archivo
                    </Button>
                    <Text size={'xs'} color={'subtle'} align={'center'}>o pegá una URL</Text>
                    <SegmentedControl label={'Tipo de medio'} variant={'pill'} size={'sm'} fullWidth value={urlKind} onChange={setUrlKind}
                                      options={[{value: 'image', label: 'Imagen'}, {value: 'video', label: 'Video'}]}/>
                    <Input value={url}
                           label={'URL'}
                           type={'url'}
                           placeholder={urlKind === 'video' ? 'https://youtube.com/…' : 'https://…/imagen.jpg'}
                           onTextChange={text => {
                               setUrl(text);
                               setError(undefined);
                               if (isVideoUrl(text)) setUrlKind('video');
                           }}/>
                    {error && <Text size={'xs'} intent={'danger'} role={'alert'}>{error}</Text>}
                </div>
            </Modal>
        </div>
    );
};
