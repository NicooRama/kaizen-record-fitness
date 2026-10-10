import {Text} from "@consus/react-ui";

interface Props {
    children: React.ReactNode;
    optional?: boolean;
    hint?: React.ReactNode;
    id?: string;
}

/** El rótulo de un grupo de controles del formulario, con "· opcional" y un dato a la derecha. */
export const FieldLabel = ({children, optional, hint, id}: Props) => (
    <div className={'flex items-baseline justify-between gap-sm'}>
        <Text id={id} tag={'span'} size={'sm'} weight={'semiBold'}>
            {children}
            {optional && <Text tag={'span'} size={'sm'} weight={'regular'} color={'subtle'}> · opcional</Text>}
        </Text>
        {hint && <Text tag={'span'} size={'xxs'} color={'subtle'}>{hint}</Text>}
    </div>
);
