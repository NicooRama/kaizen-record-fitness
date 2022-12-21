/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {Card, Collapse, IconButton, Text} from "@consus/react-ui-v2";
import {DayHeader} from "../../../routines/components/details/DayHeader";
import {TrainingDayForm} from "./TrainingDayForm";
import {TrainingDay} from "../../training.interface";
import {faList} from "@fortawesome/free-solid-svg-icons";
import {faWpforms} from "@fortawesome/free-brands-svg-icons";
import {useSwitchView} from "./useSwitchView";
import {TrainingDayDetails} from './TrainingDayDetails';

const DayContainer = styled(Card)`
  background-color: white;
`

const SwitchButton = styled(IconButton)`
  &.circle {
    padding: ${({theme}: any) => theme.spacing.xxs}px;   
  }
`

const DayContent = styled.div`
  padding-top: ${({theme}: any) => theme.spacing.xxs}px;
`

interface Props {
    previousDays: TrainingDay[];
    trainingDay: TrainingDay;
    index: number;
    saveDay: (values: any) => Promise<void>;

}

export const views = {
    form: {
        id: 'form',
        changeTo: 'details',
        icon: faList
    },
    details: {
        id: 'details',
        changeTo: 'form',
        icon: faWpforms
    }
}

export const TracingDay = ({previousDays, trainingDay, index, saveDay}: Props) => {
    const [view, changeView] = useSwitchView(views, views.details);

    const handleChangeView = (e: any) => {
        e.stopPropagation();
        changeView();
    }

    return (<DayContainer>
        <Collapse title={() => <DayHeader day={trainingDay} index={index}>
            <SwitchButton type={'button'} variant={'secondary'} circle mini icon={view.icon} onClick={handleChangeView} />
        </DayHeader>} initialOpen={false}>
            <DayContent>
                <Text size={'sm'}>
                    { trainingDay.date }
                </Text>
                {
                    view.id === 'details' ? <TrainingDayDetails trainingDay={trainingDay} /> :
                        <TrainingDayForm day={trainingDay} onSubmit={saveDay}
                        previousDays={previousDays}
                        />
                }
            </DayContent>
        </Collapse>
    </DayContainer>)
};
