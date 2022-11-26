export const moveUp = (moveFn: (from: number, to: number) => void, index: number) => {
    if(index === 0) {
        return;
    }
    moveFn(index, index - 1);
}

export const moveDown = (moveFn: (from: number, to: number) => void, index: number, length: number) => {
    if(index === length - 1) {
        return;
    }
    moveFn(index, index + 1);
}
