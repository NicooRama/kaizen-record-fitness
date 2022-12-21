/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {fontAwesomeToIcon, Icon, Text} from "@consus/react-ui-v2";
import {faSortDown, faSortUp} from "@fortawesome/free-solid-svg-icons";
import {StrUtils} from "@consus/js-utils";

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;

  p {
    padding-top: 1px;
  }
`

const IconsContainer = styled.div`
  display: flex;
  flex-direction: column;
  
  svg {
    cursor: pointer;
    
    &:hover {
      path {
        fill: ${({theme}: any) => theme.colors.primary.normal};
      }
    }
  }
`

interface Props {
    children: any;
    onSortUp: () => void;
    onSortDown: () => void;
}

export const SortableTitle = ({
                                  children,
                                  onSortUp,
                                  onSortDown,
                              }: Props) => {

    const handleSortUp = (e: any) => {
        e.stopPropagation();
        onSortUp();
    }
    const handleSortDown = (e: any) => {
        e.stopPropagation();
        onSortDown();
    }

    //0 0 320 280
    const sortUpIcon = {
        ...fontAwesomeToIcon(faSortUp),
        viewBox: '0 0 320 280'
    };

    const sortDownIcon = {
        ...fontAwesomeToIcon(faSortDown),
        viewBox: '0 320 320 240'
    }

    const size = 12;

    return (<Container>
        <IconsContainer>
            <Icon icon={sortUpIcon} width={size} height={size} color={'gray.black'} onClick={handleSortUp}/>
            <Icon icon={sortDownIcon} width={size} height={size} color={'gray.black'} onClick={handleSortDown}/>
        </IconsContainer>
        {
            StrUtils.isString(children) ? <Text>{children}</Text> : children
        }
    </Container>)
};
