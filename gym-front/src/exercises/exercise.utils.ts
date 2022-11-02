import {Exercise} from "./exercise.interface";

export const hasImage = ({images}: Exercise) => images && images.length > 0 && (images[0].storedUrl || images[0].url)

export const hasMedia = ({images, videos}: Exercise) => images?.length > 0 || videos?.length > 0;
