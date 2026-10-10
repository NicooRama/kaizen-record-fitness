import {useState} from "react";
import clsx from "clsx";
import {Card, Heading, Modal, Text, VideoFrame} from "@consus/react-ui";
import {Exercise} from "../../exercise.interface";
import {mediaSrc} from "../../exercise.utils";
import {ExerciseThumbnail} from "../ExerciseThumbnail/ExerciseThumbnail";

interface Props {
    exercise: Exercise;
    /**
     * `stack` (escritorio): videos a lo ancho y las imágenes de a dos.
     * `strip` (móvil): una tira horizontal que se desliza con el dedo, para que
     * los medios no empujen el resto de la pantalla hacia abajo.
     */
    layout?: 'stack' | 'strip';
}

const YOUTUBE = /youtube\.com|youtu\.be/i;

/** Un video de YouTube va en iframe; un archivo subido al storage, en un <video> nativo. */
const Video = ({src, className}: { src: string, className?: string }) => (
    <div className={clsx('overflow-hidden rounded-lg border border-line-muted bg-surface-sunken', className)}>
        {YOUTUBE.test(src)
            ? <VideoFrame videoUrl={src} normalizeUrl className={'size-full'}/>
            : <video src={src} controls preload={'metadata'} className={'size-full bg-inverse object-contain'}/>}
    </div>
);

/**
 * Las imágenes y videos del ejercicio. Tocar una imagen la abre entera: en la
 * miniatura se recorta.
 */
export const ExerciseMediaGallery = ({exercise, layout = 'stack'}: Props) => {
    const [zoomed, setZoomed] = useState<string>();
    const videos = (exercise.videos || []).map(mediaSrc).filter((src): src is string => !!src);
    const images = (exercise.images || []).map(mediaSrc).filter((src): src is string => !!src);

    if (videos.length === 0 && images.length === 0) return null;

    const imageButton = (image: string, index: number, className: string) => (
        <button key={image} type={'button'} onClick={() => setZoomed(image)}
                aria-label={`Ver imagen ${index + 1} de ${exercise.name}`}
                className={clsx('cursor-zoom-in overflow-hidden rounded-lg border border-line-muted bg-surface p-0', className)}>
            <ExerciseThumbnail src={image} alt={''} fit={'contain'} className={'size-full bg-surface'}/>
        </button>
    );

    const zoomModal = (
        <Modal open={!!zoomed} onClose={() => setZoomed(undefined)} title={exercise.name} size={'lg'}>
            {zoomed && <img src={zoomed} alt={exercise.name} className={'max-h-[75vh] w-full object-contain'}/>}
        </Modal>
    );

    if (layout === 'strip') {
        const single = videos.length + images.length === 1;
        const itemClassName = clsx('flex-none snap-start', single ? 'w-full' : 'w-[85%]');
        return (
            <div className={'scrollbar-none flex snap-x snap-mandatory gap-md overflow-x-auto'}>
                {videos.map(video => <Video key={video} src={video} className={clsx(itemClassName, 'aspect-video')}/>)}
                {images.map((image, index) => imageButton(image, index, clsx(itemClassName, 'aspect-[4/3]')))}
                {zoomModal}
            </div>
        );
    }

    const total = videos.length + images.length;

    return (
        <Card padding={'lg'}>
        <div className={'flex flex-col gap-md'}>
            <div className={'flex items-baseline justify-between gap-sm'}>
                <Heading level={2} size={'sm'}>Imágenes y videos</Heading>
                {total > 1 && <Text size={'xs'} color={'subtle'}>{total}</Text>}
            </div>
            {videos.map(video => <Video key={video} src={video} className={'aspect-video'}/>)}
            {/* `auto-fill` deja las columnas vacías en su lugar: una imagen sola queda
                del tamaño de una miniatura y no se estira a todo el ancho. */}
            {images.length > 0 && (
                <div className={'grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-md'}>
                    {images.map((image, index) => imageButton(image, index, 'aspect-[3/4]'))}
                </div>
            )}
            {zoomModal}
        </div>
        </Card>
    );
};
