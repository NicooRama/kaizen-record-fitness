import {Collapse} from "@consus/react-ui-v2";

export const FiltersCollapse = ({title, children, initialOpen = false}: any) => (
    <Collapse title={title} titleProps={{size: 'xs', weight: 'semiBold'} as any} initialOpen={initialOpen}>
        {children}
    </Collapse>
)
