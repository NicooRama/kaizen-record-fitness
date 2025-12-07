export const widthDecorator = (width: string | number = '500px') => (Story) => (
    <div style={{width}}>
        <Story/>
    </div>
);
