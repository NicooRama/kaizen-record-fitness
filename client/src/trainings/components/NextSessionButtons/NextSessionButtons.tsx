import {FlexContainer} from "@consus/react-ui";
import {NextSet} from "../../training.interface";
import {NextSessionButton, nextSetConfig} from "./NextSessionButton";

export interface NextSessionButtonsProps {
    value?: NextSet;
    onChange: (value: NextSet) => void;
    className?: string;
}

export const NextSessionButtons = ({value, onChange, className}: NextSessionButtonsProps) => {
    return (
        <FlexContainer align={'center'} gap={'xs'} className={className}>
            <FlexContainer gap={'xxs'}>
                {(Object.keys(nextSetConfig) as NextSet[]).map((key) => (
                    <NextSessionButton
                        key={key}
                        type={key}
                        active={value === key}
                        onClick={() => onChange(key)}
                    />
                ))}
            </FlexContainer>
        </FlexContainer>
    );
};
