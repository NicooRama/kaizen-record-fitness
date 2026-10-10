import {Card, SkeletonSquare, SkeletonText} from "@consus/react-ui";

export const ExerciseCardSkeleton = () => (
    <Card padding={'none'} clip>
        <SkeletonSquare width={'100%'} className={'aspect-[4/3] h-auto'}/>
        <div className={'flex flex-col gap-md p-lg'}>
            <SkeletonText size={'sm'} width={'80%'}/>
            <SkeletonText size={'xs'} width={'50%'}/>
            <SkeletonText size={'xs'} width={'60%'}/>
        </div>
    </Card>
);
