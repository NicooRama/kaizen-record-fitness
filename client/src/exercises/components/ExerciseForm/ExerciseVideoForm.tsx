import styled from "styled-components";
import { FormInputFileOrUrl } from "../../../shared/lib/@consus/react-forms/FormInputFileOrUrl"
import { ExerciseVideo } from "./ExerciseVideo"
import {
    InteractiveRemoveButton, Card, GridContainer, FlexContainer, Text, Button,
    IconButton,
    fontAwesomeToIcon
} from '@consus/react-ui';
import { useRef, useState } from "react";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { useFormik, useFormikContext } from "formik";

const ExerciseVideoContainer = styled.div`
  border: ${({ theme }: any) => theme.border};
  border-radius: ${({ theme }: any) => theme.borderRadius}px;
  display: flex;
  justify-content: center;
  align-items: center;
`

const MediaControl = styled(Card)`
  position: relative;
  display: grid;
  gap: ${({ theme }: any) => theme.spacing.xs}px;
  grid-template-rows: 320px auto;
  height: fit-content;
  
  span {
    height: 24px;
    .children {
      display: none
    }
  }
`

export const ExerciseVideoForm = ({
    video,
    index,
    remove,
}) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const { setFieldValue } = useFormikContext();

    const [screenshot, setScreenshot] = useState<string>();

    const handleCapture = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!video || !canvas) return;

        const originalWidth = video.videoWidth;
        const originalHeight = video.videoHeight;

        const maxHeight = 320;

        const scale = originalHeight > maxHeight ? maxHeight / originalHeight : 1;

        const width = originalWidth * scale;
        const height = originalHeight * scale;

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(video, 0, 0, width, height);

        const dataURL = canvas.toDataURL("image/png");
        setScreenshot(dataURL);
        setFieldValue('images[0].file', dataURL);
    };

    return (<MediaControl key={`video${index}`}>
        <InteractiveRemoveButton onClick={() => remove(index)} onCorner type={'button'} />
        {/* Canvas oculto solo para capturar el frame */}
        <canvas ref={canvasRef} style={{ display: "none" }} />
        <ExerciseVideoContainer>
            <ExerciseVideo video={(video.file || video.url || video.storedUrl)!} videoRef={videoRef} />
        </ExerciseVideoContainer>

        <GridContainer columns='1fr auto'>
            <FormInputFileOrUrl fileName={`videos.${index}.file`}
                urlLabel='Url video'
                fileLabel='Subir video'
                urlName={`videos.${index}.url`} accept="video/*" />
            <FlexContainer direction='column' gap={'xxs'}>
                <Text size='sm'>Miniatura</Text>
                <IconButton type='button' variant='secondary' onClick={handleCapture}
                    icon={faCamera}
                >Tomar screenshot</IconButton>
            </FlexContainer>
        </GridContainer>
    </MediaControl>)
}