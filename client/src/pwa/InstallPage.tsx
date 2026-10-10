import {ReactNode, useState} from "react";
import {Button, Card, Heading, PageContainer, PageHeaderBar, PageHeaderRow, PageHeaderTitle, Text} from "@consus/react-ui";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowUpFromBracket, faCircleCheck, faDownload, faSquarePlus} from "@fortawesome/free-solid-svg-icons";
import {promptInstall, useInstallState} from "./install";
import {PageTitle} from "../shared/components/PageTitle";

const Step = ({number, children}: { number: number, children: ReactNode }) => (
    <li className={'flex items-start gap-md'}>
        <span className={'flex size-[24px] flex-none items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand-fg'}>{number}</span>
        <Text tag={'span'} size={'sm'} className={'pt-[2px]'}>{children}</Text>
    </li>
);

const benefits = [
    'Se abre desde el inicio del teléfono, a pantalla completa, como cualquier app.',
    'Sin señal en el gimnasio ves tus rutinas y entrenamientos, y lo que registres se guarda en el teléfono hasta que vuelva la conexión.',
    'Se actualiza sola.',
];

/** Instalar la app: el diálogo del navegador cuando existe, o los pasos de Safari en iPhone. */
export const InstallPage = () => {
    const {installed, canPrompt, manualIos} = useInstallState();
    const [installing, setInstalling] = useState(false);

    const install = async () => {
        setInstalling(true);
        try {
            await promptInstall();
        } finally {
            setInstalling(false);
        }
    };

    return (
        <PageContainer rhythm={'none'}>
            <PageTitle title={'Instalar app'}/>
            <PageHeaderBar>
                <PageHeaderRow align={'center'}>
                    <PageHeaderTitle title={'Instalar app'} subtitle={'Kaizen Fitness en la pantalla de inicio'}/>
                </PageHeaderRow>
            </PageHeaderBar>
            <div className={'mx-auto flex w-full max-w-[640px] flex-col gap-xlg pt-lg pb-x1'}>
                <Card padding={'lg'}>
                    <div className={'flex flex-col gap-lg'}>
                        <ul className={'m-0 flex list-none flex-col gap-sm p-0'}>
                            {benefits.map(benefit => (
                                <li key={benefit} className={'flex items-start gap-sm'}>
                                    <FontAwesomeIcon icon={faCircleCheck} className={'mt-[3px] flex-none text-success-fg'}/>
                                    <Text tag={'span'} size={'sm'}>{benefit}</Text>
                                </li>
                            ))}
                        </ul>

                        {installed ? (
                            <Text size={'sm'} weight={'semiBold'} intent={'success'}>La app ya está instalada en este dispositivo.</Text>
                        ) : canPrompt ? (
                            <Button intent={'brand'} iconStart={<FontAwesomeIcon icon={faDownload}/>} loading={installing} onClick={install}>
                                Instalar Kaizen Fitness
                            </Button>
                        ) : manualIos ? (
                            <div className={'flex flex-col gap-md'}>
                                <Heading level={2} size={'sm'}>En iPhone, desde Safari</Heading>
                                <ol className={'m-0 flex list-none flex-col gap-md p-0'}>
                                    <Step number={1}>Tocá <FontAwesomeIcon icon={faArrowUpFromBracket} aria-label={'Compartir'}/> <strong>Compartir</strong> en la barra de Safari.</Step>
                                    <Step number={2}>Elegí <FontAwesomeIcon icon={faSquarePlus} aria-hidden={true}/> <strong>Agregar a inicio</strong>.</Step>
                                    <Step number={3}>Tocá <strong>Agregar</strong>: la app aparece en tu pantalla de inicio.</Step>
                                </ol>
                            </div>
                        ) : (
                            <Text size={'sm'} color={'muted'}>
                                Este navegador no permite instalarla desde acá. Probá con Chrome o Edge (en Android o en la compu), o con Safari en iPhone.
                            </Text>
                        )}
                    </div>
                </Card>
            </div>
        </PageContainer>
    );
};
