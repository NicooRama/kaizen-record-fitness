/** @jsxImportSource @emotion/react */
import {Static} from '../../../statics/static.interfaces';
import {FormCheckOptionSelector, FormRadioGroup} from "@consus/react-forms-v2";
import * as Yup from 'yup';

interface Props {
    plans: Static[];
    actions: Static[];
    equipments: Static[];
    modalities: Static[];
}

export const additionalInformationValidationSchema = Yup.object({})

export const ExerciseAdditionalInformationForm = ({
                                                      plans,
                                                      actions,
                                                      equipments,
                                                      modalities,
                                                  }: Props) => {
    return (<>
        <FormCheckOptionSelector label={'Plan'} name={'plans'} options={plans} render={'name'}/>
        <FormRadioGroup label={'Acción'} name={'action'} options={actions} render={'name'}/>
        <FormCheckOptionSelector label={'Equipo necesario'} name={'requiredEquipments'} options={equipments}
                                 render={'name'}/>
        <FormCheckOptionSelector label={'Modalidad'} name={'modalities'} options={modalities} render={'name'}/>
    </>)
};
