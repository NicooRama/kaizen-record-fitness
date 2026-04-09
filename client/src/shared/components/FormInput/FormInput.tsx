import {useController, Control, FieldValues, Path} from "react-hook-form";
import {InputHTMLAttributes} from "react";

export interface FormInputProps<T extends FieldValues> extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {
    name: Path<T>;
    control: Control<T>;
}

export const FormInput = <T extends FieldValues>({
    name,
    control,
    ...props
}: FormInputProps<T>) => {
    const {
        field,
        fieldState: {error},
    } = useController({
        name,
        control,
    });

    return (
        <input
            id={name}
            {...field}
            {...props}
        />
    );
};
