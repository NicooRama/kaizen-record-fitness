/** @jsxImportSource @emotion/react */
import {Divider, fontAwesomeToIcon, Icon, mobileMediaQuery, Popover, useToggle} from '@consus/react-ui-v2';
import styled from '@emotion/styled';
import {PerformedSet, TrainingExercise} from "../../../../training.interface";
import {faHistory} from "@fortawesome/free-solid-svg-icons";
import {PerformedSets} from "../../PerformedSets";

const Container = styled.span`
  display: flex;
`

const HistoryIcon = styled(Icon as any)`
  cursor: pointer;

  &:hover {
    path {
      fill: ${({theme}: any) => theme.colors.primary.normal};
    }
  }
`

const PerformedSetsHistoryContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  ${mobileMediaQuery} {
    max-width: 300px;     
  }
`

interface Props {
    exercises: TrainingExercise[];
}

const PerformedSetsHistory = ({history}: { history: PerformedSet[][] }) => (
    <PerformedSetsHistoryContainer>
        {
            history.map((performedSets, i) => <>
                <PerformedSets sets={performedSets} key={`performedSet${i}`}/>
                {
                    history.length -1 !== i && <Divider />
                }
            </>)
        }
    </PerformedSetsHistoryContainer>
)

export const ExerciseHistoryIcon = ({exercises}: Props) => {
    const [isOpen, {toggle, turnOff}]: any = useToggle(false);
    return (<Popover isOpen={isOpen}
                     onClose={turnOff}
                     content={<PerformedSetsHistory history={exercises.map(e => e.performedSets)}/>}
                     header={'Historial'}
    >
        <Container>
            <HistoryIcon icon={fontAwesomeToIcon(faHistory)}
                         color={'gray.darkest'}
                         width={16}
                         height={16}
                         onClick={toggle}
            />
        </Container>
    </Popover>)
};
