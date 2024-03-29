import * as Yup from 'yup';

export const StandarValidations = {
    numberWithEmpty: (message = 'Solo puede ingresar números') => Yup.string()
        .nullable()
        .matches(/^[0-9]+$/, {
            message: message,
            excludeEmptyString: true
        })
}
