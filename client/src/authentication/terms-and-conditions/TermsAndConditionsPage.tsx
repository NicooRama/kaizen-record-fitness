import React from 'react';
import {MainContainer} from '../../core/components/MainContainer';

import {PageTitle} from "../../shared/components/PageTitle";

// Nested clauses are indented one level, and the inline `.bold` spans carry the
// clause numbering emphasis.
const Section = ({children}: { children: React.ReactNode }) =>
    <div className={"[&_p>p]:ml-md [&_p_span.bold]:font-semibold"}>{children}</div>

const SectionText = ({children}: { children: React.ReactNode }) => <div>{children}</div>

const Title = ({children}: { children: React.ReactNode }) =>
    <h2 className={"text-center"}>{children}</h2>


export const TermsAndConditionsPage = () => (
    <MainContainer>
        <PageTitle title={'Términos y condiciones'}/>
        <Title>TÉRMINOS Y CONDICIONES DEL SITIO DE INTERNET</Title>
        <Title>nutrition.kaizen-record.com</Title>
        <Section>
            <h3>CLÁUSULA <span className="bold">(1)</span>. Definiciones</h3>
            <SectionText>
                <p>AAIP: Agencia de Acceso a la Información Pública creada por la Ley N° 27.275.</p>
                <p>Acceder: una o más acciones del Usuario necesarias: tratándose del Sitio, para el Acceso del Sitio;
                    o, tratándose de un Sitio de Tercero, para abrir conforme al protocolo de Internet denominado
                    Hypertext Transfer Protocol (HTTP) o al protocolo de Internet denominado Hypertext Transfer Protocol
                    Secure (HTTPS) una o más conexiones HTTP o HTTPS, respectivamente, entre la dirección de Internet de
                    dicho Sitio de Tercero y la dirección de Internet de un dispositivo utilizado por el Usuario para
                    abrir cada dicha conexión.</p>
                <p>Acceso del Sitio: la apertura conforme al protocolo de Internet denominado Hypertext Transfer
                    Protocol (HTTP) o al protocolo de Internet denominado Hypertext Transfer Protocol Secure (HTTPS) de
                    una o más conexiones HTTP o HTTPS, respectivamente, entre la dirección de Internet del Sitio y la
                    dirección de Internet de un dispositivo utilizado por el Usuario para abrir cada dicha conexión.</p>
                <p>Actividad en el Sitio: la utilización por el Usuario de una o más funcionalidades incluidas y
                    habilitadas en el Sitio.</p>
                <p>Administrador: la siguiente persona humana: Nicolás Ezequiel Rama, con DNI 38176017 y CUIL
                    20-38176017-1, y con correo electrónico en consusprogramacion@gmail.com.</p>
                <p>Autoridad Pública: cualquier órgano legislativo, ejecutivo o judicial de carácter nacional,
                    provincial o municipal.</p>
                <p>Cookie: cada archivo digital que cumple los siguientes requisitos: <span className="bold">(1)</span> es creado por un sitio de
                    Internet accedido por el Usuario por primera vez; <span className="bold">(2)</span> almacena uno o más datos sobre el Usuario (por
                    ej., su identificación de acceso) y/o la actividad del Usuario en dicho sitio de Internet (por ej.,
                    las selecciones realizadas) con la finalidad de facilitar al Usuario el acceso a dicho sitio de
                    Internet y la actividad en el mismo al menos por segunda vez; <span className="bold">(3)</span> es almacenado por el navegador web
                    que el Usuario utilizó para acceder a dicho sitio de Internet por primera vez; y <span className="bold">(4)</span> puede ser leído
                    solamente o leído y modificado por dicho sitio de Internet si el Usuario vuelve a acceder a dicho
                    sitio de Internet utilizando el mismo navegador web al menos por segunda vez.</p>
                <p>Credencial de Seguridad: uno o más Datos Personales y/u otros datos u otra información suministrados
                    por
                    una persona humana, por sí misma o por intermedio de un programa informático no autorizado previa y
                    expresamente por el Administrador, para otorgar a dicha persona humana una identidad única e
                    inequívoca
                    como Usuario.</p>
                <p>Dato Personal: cada dato de propiedad del Usuario (incluyendo, sin limitación, cada dato sobre el
                    dispositivo utilizado por el Usuario para Acceder al Sitio -modelo, sistema operativo, conexión,
                    etc.- y
                    la ubicación geográfica del Usuario durante la Permanencia en el Sitio) que cumple los siguientes
                    requisitos: <span className="bold">(1)</span> conforme a la Ley 25326 no está prohibido al Administrador recolectarlo del Usuario
                    conforme al apartado <span className="bold">(b)</span> de la Cláusula Privacidad y Protección de Datos Personales; y <span className="bold">(2)</span> no es de
                    conocimiento público al momento en que el Administrador lo recolecta del Usuario conforme al
                    apartado
                    <span className="bold">(b)</span> de la Cláusula Privacidad y Protección de Datos Personales.</p>
                <p>Ley 25326: la Ley N° 25.326 y el Decreto N° 1558/2001 del Poder Ejecutivo nacional.</p>
                <p>Órgano de Control: la AAIP o aquella otra Autoridad Pública que fuere dotada de la competencia
                    establecida en el art. 29 Ley 25326 en reemplazo de la AAIP.</p>
                <p>Permanecer en el Sitio: una o más acciones del Usuario, en el Sitio y conforme a los TyC, necesarias
                    para prolongar la Permanencia en el Sitio.</p>
                <p>Permanencia en el Sitio: el tiempo que transcurriere desde, e incluyendo, el Acceso del Sitio hasta,
                    e
                    incluyendo, la Salida del Sitio.</p>
                <p>Propietario: el Administrador.</p>
                <p>Salida del Sitio: el cierre conforme al protocolo de Internet denominado Hypertext Transfer Protocol
                    (HTTP) o al protocolo de Internet denominado Hypertext Transfer Protocol Secure (HTTPS) de la única
                    o la
                    última, según el caso, conexión HTTP o HTTPS, respectivamente, abierta por el Acceso del Sitio.</p>
                <p>Sitio: cada archivo digital vacío o conteniendo uno o más textos (originales o reproducciones
                    autorizadas), imágenes, videos, sonidos, gráficos, iconos, logotipos, isotipos, marcas, dibujos,
                    emblemas, combinaciones de colores, combinación de letras y números, frases publicitarias u otro
                    contenido digital o digitalizado (distinto de instrucciones de programa informático) y cada archivo
                    de
                    programa informático (ya sea que utilice uno o más de los anteriores archivos digitales o no)
                    directa o
                    indirectamente asociado por el Administrador con la dirección de Internet a la que corresponde el
                    siguiente nombre de dominio:
                    nutrition.kaizen-record.com</p>
                <p>Sitio de Tercero: cada dirección de Internet distinta del Sitio.</p>
                <p>Software No Autorizado: uno o más archivos digitales, ejecutables o no, o programas informáticos
                    distintos de Software Prohibido y desarrollados para modificar, por sí solos o vinculados con uno o
                    más
                    otros archivos digitales o programas informáticos (ya cuenten éstos con autorización previa y
                    expresa
                    del Administrador en el Sitio y/o por correo electrónico enviado al Usuario o no), de manera actual
                    o
                    potencial, total o parcialmente, temporaria o definitivamente, con efecto inmediato o diferido,
                    continuo
                    o intermitente, sin la autorización previa y expresa del Administrador en el Sitio y/o por correo
                    electrónico enviado al Usuario, el funcionamiento regular (incluyendo, sin limitación, la
                    confidencialidad, integridad o disponibilidad) del Sitio estipulado por el Administrador.</p>
                <p>Software Prohibido: uno o más archivos digitales, ejecutables o no, o programas informáticos
                    desarrollados para interferir, por sí solos o vinculados con uno o más otros archivos digitales o
                    programas informáticos (ya sean éstos maliciosos o no), de manera actual o potencial, total o
                    parcialmente, temporaria o definitivamente, con efecto inmediato o diferido, continuo o
                    intermitente,
                    con el funcionamiento regular (incluyendo, sin limitación, la confidencialidad, integridad o
                    disponibilidad) del Sitio estipulado por el Administrador.</p>
                <p>Tribunales: los órganos judiciales locales competentes por razón de la materia indicados en la
                    Cláusula
                    Tribunales Judiciales Competentes.</p>
                <p>TyC: los presentes Términos y Condiciones del Sitio.</p>
                <p>Usuario: cada persona humana que Accede al Sitio, Permanece en el Sitio y realiza la Actividad en el
                    Sitio, por sí misma o por intermedio de un programa informático no autorizado previa y expresamente
                    por
                    el Administrador, y cada Usuario Necesario; estipulándose que la Actividad en el Sitio realizada con
                    Credencial de Seguridad se considerará realizada por la persona humana que suministró, por sí misma
                    o
                    por intermedio de un programa informático no autorizado previa y expresamente por el Administrador,
                    dicha Credencial de Seguridad.</p>
                <p>Usuario Necesario: cada persona humana que es titular o delegada de la responsabilidad parental o
                    representante necesaria, según el caso, de otra persona humana que Accede al Sitio, por sí misma o
                    por
                    intermedio de un programa informático no autorizado previa y expresamente por el Administrador, y no
                    tiene 18 (dieciocho) años de edad cumplidos y no está emancipado por matrimonio o por otra causa no
                    goza
                    de capacidad civil para Acceder al Sitio, Permanecer en el Sitio y realizar la Actividad en el Sitio
                    cumpliendo los TyC.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA <span className="bold">(2)</span>. Finalidad de los TyC</h3>
            <SectionText>
                <p><span className="bold">(a)</span> Los TyC:
                    <p>
                        <span className="bold">(I)</span> se aplican y, por lo tanto, detallan la relación contractual
                        entre el Usuario y el
                        Administrador a
                        propósito del Acceso del Sitio, la Permanencia en el Sitio, la Actividad en el Sitio y la Salida
                        del
                        Sitio; y</p>
                    <p>
                        <span className="bold">(II)</span> no se aplican a ningún Sitio de Tercero ya sea antes del
                        Acceso del Sitio, durante la
                        Permanencia
                        en el Sitio a partir del Acceso del Sitio de Tercero de que se trate mediante la utilización por
                        el
                        Usuario de uno o más enlaces a dicho Sitio de Tercero incluidos y habilitados en el Sitio para
                        Acceder a
                        dicho Sitio de Tercero o después de la Salida del Sitio.</p></p>
                <p><span className="bold">(b)</span> La utilización por el Usuario de uno o más enlaces a un Sitio de
                    Tercero incluidos y habilitados
                    en
                    el Sitio para Acceder a dicho Sitio de Tercero se rige especialmente por lo dispuesto en la Cláusula
                    Sitios de Terceros.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA <span className="bold">(3)</span>. Consecuencias de Acceder al Sitio</h3>
            <SectionText>
                <p>
                    <span className="bold">(a)</span> Cada Acceso del Sitio automáticamente representa:
                    <p><span className="bold">(I)</span> para el Usuario:
                        <p><span className="bold">(1)</span> su aceptación sin condiciones y total de los TyC; y</p>
                        <p><span className="bold">(2)</span> sus manifestaciones según la Cláusula Manifestaciones del Usuario; y</p>
                    </p>
                    <p>
                        <span className="bold">(II)</span> para el Administrador: su autorización del Acceso del
                        Sitio, la
                        Permanencia en el
                        Sitio, la
                        Actividad en el Sitio y la Salida del Sitio exclusivamente sobre la base de lo dispuesto en el
                        sub-apartado (I).
                    </p>
                </p>
                <p>
                    <span className="bold">(b)</span> A los fines de esta Cláusula los TyC son los publicados por el
                    Administrador en el
                    Sitio durante la
                    Permanencia en el Sitio salvo indicación expresa en contrario del Administrador en el Sitio y/o por
                    correo electrónico enviado al Usuario.
                </p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA <span className="bold">(4)</span>. Manifestaciones del Usuario</h3>
            <SectionText>
                <p>
                    El Usuario manifiesta:
                    <p>
                        <span className="bold">(a)</span> alternativamente:
                        <p>
                            <span className="bold">(I)</span> tener 18 (dieciocho) años de edad cumplidos o estar emancipado por matrimonio y, en
                            cualquier caso,
                            gozar de capacidad civil para Acceder al Sitio, Permanecer en el Sitio y realizar la
                            Actividad en el
                            Sitio cumpliendo los TyC; o
                        </p>
                        <p>
                            <span className="bold">(II)</span> no tener 18 (dieciocho) años de edad cumplidos y no estar emancipado por matrimonio o
                            por otra
                            causa no gozar de capacidad civil pero, no obstante ello, contar con autorización,
                            asistencia,
                            asesoramiento y supervisión de un Usuario Necesario para Acceder al Sitio, Permanecer en el
                            Sitio y
                            realizar la Actividad en el Sitio cumpliendo los TyC; y
                        </p>
                    </p>
                    <p>
                        <span className="bold">(b)</span> ser Usuario Necesario de otro Usuario que no tiene 18 (dieciocho) años de edad cumplidos y
                        no está
                        emancipado por matrimonio o por otra causa no goza de capacidad civil pero, no obstante ello,
                        cuenta con
                        su autorización, asistencia, asesoramiento y supervisión para Acceder al Sitio, Permanecer en el
                        Sitio y
                        realizar la Actividad en el Sitio cumpliendo los TyC; y
                    </p>
                    <p>
                        <span className="bold">(c)</span> no estar obligado por el Administrador para Acceder al Sitio, Permanecer en el Sitio y
                        realizar la
                        Actividad en el Sitio; y
                    </p>
                    <p>
                        <span className="bold">(d)</span> no necesitar obtener autorización o consentimiento de una persona humana o jurídica o una
                        Autoridad
                        Pública para Acceder al Sitio, Permanecer en el Sitio y realizar la Actividad en el Sitio
                        (excepto por
                        la autorización de un Usuario Necesario, en su caso, y la autorización del Administrador
                        conforme al
                        apartado (a) sub-apartado (II) de la Cláusula Consecuencias de Acceder al Sitio) o, de lo
                        contrario,
                        contar con dicha autorización o dicho consentimiento; y
                    </p>
                    <p>
                        <span className="bold">(e)</span> si Accede al Sitio por intermedio de un programa informático no autorizado previa y
                        expresamente por

                        el Administrador:
                        <p><span className="bold">(I)</span> conocer que dicho programa informático no es Software Prohibido; y</p>
                        <p><span className="bold">(II)</span> conocer que dicho programa informático no es Software No Autorizado; y</p>
                        <p><span className="bold">(III)</span> no necesitar obtener autorización o consentimiento de una persona humana o jurídica o
                            una
                            Autoridad Pública para Acceder al Sitio, Permanecer en el Sitio y realizar la Actividad en
                            el Sitio por
                            intermedio de dicho programa informático (excepto por la autorización de un Usuario
                            Necesario, en su
                            caso, y la autorización previa y expresa del Administrador en el Sitio y/o por correo
                            electrónico
                            enviado al Usuario) o, de lo contrario, contar con dicha autorización o dicho
                            consentimiento.</p>
                    </p>
                </p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA <span className="bold">(5)</span>. Derechos del Usuario</h3>
            <SectionText>
                <p>
                    Además de sus otros derechos establecidos por los TyC y la legislación aplicable, el Usuario tiene
                    derecho también a:
                    <p>
                        <span className="bold">(a)</span> poder consultar en el Sitio, en cualquier momento durante la Permanencia en el Sitio, la
                        versión de
                        los TyC vigente al momento de dicha consulta; y</p>

                    <p><span className="bold">(b)</span> obtener de la ayuda técnica que estuviere disponible en el Sitio asesoramiento sobre la
                        solución de
                        cualquier problema técnico que el Usuario hubiera encontrado para realizar la Actividad en el
                        Sitio; y</p>
                    <p><span className="bold">(c)</span> decidir sobre la conveniencia y oportunidad de la Salida del Sitio a su entera discreción
                        excepto
                        que la Salida del Sitio se adelantare por causa de:
                        <p><span className="bold">(I)</span> la ocurrencia de un evento de fuerza mayor; o</p>
                        <p><span className="bold">(II)</span> la operación de Software Prohibido; o</p>
                        <p><span className="bold">(III)</span> la decisión del Administrador debido:
                            <p><span className="bold">(1)</span> al incumplimiento por el Usuario de los TyC; o</p>
                            <p><span className="bold">(2)</span> a un acto del Administrador conforme a la Cláusula Modificaciones y Otras
                                Situaciones; o</p>
                            <p><span className="bold">(3)</span> al cumplimiento por el Administrador de una orden recibida de una Autoridad Pública;
                                y</p></p>
                    </p>
                    <p><span className="bold">(d)</span> no ser considerado conectado al Sitio a partir de la Salida del Sitio; estipulándose, no
                        obstante,
                        que lo dispuesto en este apartado no impedirá la atribución al Usuario de la responsabilidad
                        correspondiente por la Actividad en el Sitio cuya ejecución el Usuario hubiera programado
                        durante la
                        Permanencia en el Sitio y debiere finalizarse o debiere iniciarse y finalizarse después de la
                        Salida del
                        Sitio; y</p>
                    <p><span className="bold">(e)</span> ser informado oportuna y claramente por el Administrador, en el Sitio y/o por correo
                        electrónico
                        enviado al Usuario, de cualquier incumplimiento de los TyC de parte del Usuario que hubiera sido
                        comprobado por el Administrador; estipulándose que el Usuario podrá remediar dicho
                        incumplimiento sólo
                        si el Administrador hubiera decidido a su entera discreción considerar que dicho incumplimiento
                        es
                        remediable por el Usuario y así se lo hubiera informado a éste; estipulándose, además, que la
                        decisión
                        del Administrador de considerar que dicho incumplimiento no es remediable por el Usuario será
                        final a
                        todos los efectos legales que corresponda.</p>
                </p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (6). Obligaciones del Usuario</h3>
            <SectionText>
                <p>
                    Además de sus otras obligaciones establecidas por los TyC y la legislación aplicable, el Usuario se
                    obliga también a:
                    <p><span className="bold">(a)</span> durante la Permanencia en el Sitio:
                        <p><span className="bold">(I)</span> antes de realizar la Actividad en el Sitio:
                            <p><span className="bold">(1)</span> comprender los TyC; y</p>
                            <p><span className="bold">(2)</span> determinar con independencia del Administrador, por su propia iniciativa, a su
                                exclusiva costa y
                                bajo su exclusiva responsabilidad la legalidad de Permanecer en el Sitio y/o realizar la
                                Actividad en el
                                Sitio conforme a la legislación aplicable al Usuario, al Sitio y/o a la Actividad en el
                                Sitio en
                                vigencia al momento del Acceso del Sitio o de realizar dicha Actividad en el Sitio en el
                                lugar donde el
                                Usuario hubiere Accedido al Sitio; y</p>
                            <p><span className="bold">(3)</span> comprobar con independencia del Administrador, por su propia iniciativa, a su
                                exclusiva costa y bajo
                                su exclusiva responsabilidad la seguridad informática de la conexión que utilizare para
                                Permanecer en el
                                Sitio; y</p>
                            <p><span className="bold">(4)</span> suministrar de manera oportuna, completa, correcta y veraz los Datos Personales y/u
                                otros datos u
                                otra información que se le requiriere en el Sitio y/o por correo electrónico enviado por
                                el
                                Administrador como requisito para Permanecer en el Sitio y/o realizar la Actividad en el
                                Sitio; </p>y</p>
                        <p><span className="bold">(II)</span> realizar la Actividad en el Sitio siguiendo las instrucciones correspondientes, de
                            manera acorde
                            con la funcionalidad de dicha Actividad en el Sitio y respetando la letra y el espíritu de
                            los TyC y la
                            legislación aplicable; y</p>
                        <p><span className="bold">(III)</span> buscar, leer y comprender la información disponible en el Sitio y seguir las
                            instrucciones
                            correspondientes sobre la solución de cualquier problema que el Usuario hubiera encontrado
                            para realizar
                            la Actividad en el Sitio; y</p>
                        <p><span className="bold">(IV)</span> procurar de inmediato la ayuda técnica disponible en el Sitio, suministrar de manera
                            oportuna,
                            completa, correcta y veraz la información correspondiente y seguir las instrucciones que
                            recibiere sobre
                            la solución de cualquier problema que el Usuario hubiera encontrado para realizar la
                            Actividad en el
                            Sitio; y</p>
                        <p><span className="bold">(V)</span> mantener confidencial cada Credencial de Seguridad que generare; y</p>
                        <p><span className="bold">(VI)</span> informar de inmediato al Administrador sobre uno o más defectos, errores y
                            vulnerabilidades del
                            Sitio que el Usuario hubiera detectado involuntariamente; y</p>
                        <p><span className="bold">(VII)</span> abstenerse de:
                            <p><span className="bold">(1)</span> transmitir al Sitio:
                                <p> <span className="bold">(A)</span> Software Prohibido; y</p>
                                <p><span className="bold">(B)</span> Software No Autorizado; y</p>
                                <p><span className="bold">(C)</span> contenido digital (incluyendo, sin limitación, textos, imágenes, videos, sonidos,
                                    gráficos, etc.)
                                    desacorde con la Actividad en el Sitio o los objetivos del Sitio o que incumpliere
                                    la letra o el
                                    espíritu de los TyC o la legislación aplicable (incluyendo, sin limitación, la
                                    legislación sobre
                                    propiedad intelectual, sobre marcas y designaciones y sobre patentes de invención y
                                    modelos de
                                    utilidad); y
                                </p></p><p><span className="bold">(2)</span> intentar acceder y acceder a Datos Personales y/u otros datos u otra
                                información propios o ajenos
                                sin la autorización previa y expresa del Administrador en el Sitio y/o por correo
                                electrónico enviado al
                                Usuario; y</p>
                            <p><span className="bold">(3)</span> intentar interferir e interferir con la confidencialidad, integridad o disponibilidad
                                del Sitio; y</p>
                            <p><span className="bold">(4)</span> intentar detectar y detectar deliberadamente uno o más defectos, errores o
                                vulnerabilidades del
                                Sitio; y</p>
                            <p><span className="bold">(5)</span> informar en cualquier momento, por cualquier medio de comunicación y de cualquier
                                forma a cualquier
                                tercero (excepto una Autoridad Pública en ejercicio de sus funciones) sobre uno o más
                                defectos, errores
                                o vulnerabilidades del Sitio que el Usuario hubiera detectado involuntariamente; y</p>
                        </p>
                    </p>
                    <p><span className="bold">(b)</span> desde la Salida del Sitio:
                        <p><span className="bold">(I)</span> mantener confidencial cada Credencial de Seguridad generada durante la Permanencia en el
                            Sitio; y</p>
                        <p><span className="bold">(II)</span> Acceder al Sitio y generar una nueva y diferente Credencial de Seguridad en reemplazo de
                            cada
                            Credencial de Seguridad que hubiera generado por última vez y que hubiera dejado de ser
                            confidencial por
                            la causa que fuere; y</p>
                        <p><span className="bold">(III)</span> informar de inmediato al Administrador, en el Sitio y/o por correo electrónico enviado
                            al
                            Administrador, sobre cada Credencial de Seguridad que hubiera dejado de ser confidencial por
                            la causa
                            que fuere.</p>
                    </p>
                </p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (7). Requisitos para la Actividad en el Sitio</h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Administrador podrá en cualquier momento solicitar al Usuario, en el Sitio y/o por correo
                    electrónico enviado al Usuario, de manera previa y expresa:
                    <p><span className="bold">(I)</span> la aceptación expresa, sin condiciones y total de uno o más términos y condiciones:
                        <p><span className="bold">(1)</span> complementarios de los TyC; y/o</p>
                        <p><span className="bold">(2)</span> específicos de la totalidad o parte de la Actividad en el Sitio; y/o</p>
                    </p>
                    <p>
                        <span className="bold">(II)</span> la confirmación o información de uno o más Datos Personales y/u otros datos u otra
                        información
                        del
                        Usuario; y/o
                    </p>
                    <p>
                        <span className="bold">(III)</span> el pago de una determinada suma de dinero de acuerdo con el procedimiento de pago que el
                        Administrador informare previa y claramente al Usuario,
                        como requisito para realizar, total o parcialmente, de manera temporaria o definitiva, la
                        Actividad
                        en
                        el Sitio.</p>
                </p>
                <p>
                    <span className="bold">(b)</span> Si el Administrador realizare una solicitud conforme al apartado (a) entonces el Administrador
                    podrá
                    en cualquier momento también realizar una solicitud conforme al apartado (a) de la Cláusula Cuenta
                    de
                    Registro del Usuario.
                </p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (8). Cuenta de Registro del Usuario</h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Administrador podrá en cualquier momento solicitar al Usuario, en el Sitio y/o por correo
                    electrónico enviado al Usuario, de manera previa y expresa, la creación de una o más cuentas de
                    registro, a nombre exclusivo del Usuario y con Credencial de Seguridad, como requisito para:
                    <p><span className="bold">(I)</span> tener disponible en el Sitio, temporaria o definitivamente, información provista por el
                        Administrador y/o uno o más terceros que no estará disponible para ningún otro Usuario que no
                        hubiera
                        creado una cuenta de registro conforme a este apartado; y/o</p>
                    <p><span className="bold">(II)</span> realizar, total o parcialmente, de manera temporaria o definitiva, la Actividad en el
                        Sitio.</p></p>
                <p><span className="bold">(b)</span> Cada cuenta de registro creada por el Usuario conforme al apartado (a):
                    <p><span className="bold">(I)</span> será de titularidad y uso intransferibles; y</p>
                    <p><span className="bold">(II)</span> será de mantenimiento gratuito para el Usuario salvo indicación expresa en contrario del
                        Administrador en el Sitio y/o por correo electrónico enviado al Usuario; y</p>
                    <p><span className="bold">(III)</span> en cualquier momento:</p>
                    <p><span className="bold">(1)</span> podrá ser eliminada por decisión del Usuario sin expresión de causa salvo indicación expresa
                        en
                        contrario del Administrador en el Sitio y/o por correo electrónico enviado al Usuario; y</p>
                    <p><span className="bold">(2)</span> podrá ser suspendida por hasta 90 (noventa) días o eliminada por decisión del Administrador
                        fundada en:</p>
                    <p><span className="bold">(A)</span> el incumplimiento, total o parcial, temporario o definitivo, por el Usuario de los TyC o la
                        legislación aplicable al Usuario, al Sitio y/o a la Actividad en el Sitio; o</p>
                    <p><span className="bold">(B)</span> una orden recibida de una Autoridad Pública.</p></p>
                <p><span className="bold">(c)</span> Si el Administrador adoptare una decisión conforme al apartado (b) sub-apartado (III) punto (2)
                    entonces el Administrador comunicará dicha decisión y su fundamentación por correo electrónico
                    enviado
                    al Usuario en forma previa, simultánea o posterior a la suspensión o eliminación, según el caso, de
                    la
                    cuenta de registro excepto que, a criterio exclusivo del Administrador considerando las
                    circunstancias,
                    dicha comunicación frustrare la eficacia de la suspensión o eliminación, según el caso, de dicha
                    cuenta
                    de registro.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (9). Derechos del Administrador</h3>
            <SectionText>
                <p>Además de sus otros derechos establecidos por los TyC y la legislación aplicable, el Administrador
                    tiene
                    derecho también a:
                    <p><span className="bold">(a)</span> informar a la Autoridad Pública que lo solicitare por escrito sobre el Usuario, la
                        Permanencia en el
                        Sitio y/o la Actividad en el Sitio; y</p>
                    <p><span className="bold">(b)</span> impedir el Acceso del Sitio, la Permanencia en el Sitio y/o la Actividad en el Sitio a la
                        persona
                        humana que hubiera perdido la condición de Usuario por causa del incumplimiento, total o
                        parcial,
                        reiterado o continuo, de los TyC o la legislación aplicable al Usuario, al Sitio y/o a la
                        Actividad en
                        el Sitio.</p>
                </p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (10). Modificaciones y Otras Situaciones</h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Administrador:
                    <p><span className="bold">(I)</span> podrá a su exclusivo criterio, en cualquier momento y sin necesidad de dar aviso o
                        explicación al
                        Usuario en forma previa, simultánea o posterior:
                        <p><span className="bold">(1)</span> modificar, total o parcialmente, de manera temporaria o definitiva:
                            <p><span className="bold">(A)</span> el Sitio; y/o</p>
                            <p><span className="bold">(B)</span> los TyC; y</p></p>
                        <p><span className="bold">(2)</span> impedir con alcance general, total o parcialmente, de manera temporaria o definitiva, el
                            Acceso del
                            Sitio; y</p>
                        <p><span className="bold">(3)</span> cerrar, total o parcialmente, de manera temporaria o definitiva, el Sitio; y</p></p>
                    <p><span className="bold">(II)</span> sin perjuicio de lo dispuesto en el sub-apartado (I), podrá comunicar al Usuario, en el
                        Sitio y/o
                        por correo electrónico enviado al Usuario, en la oportunidad y durante el tiempo que en cada
                        caso el
                        Administrador determinare:
                        <p><span className="bold">(1)</span> una modificación, total o parcial, temporaria o definitiva:
                            <p><span className="bold">(A)</span> del Sitio; y/o</p>
                            <p><span className="bold">(B)</span> de los TyC; y</p></p>
                        <p><span className="bold">(2)</span> un impedimento, total o parcial, temporario o definitivo, al Acceso del Sitio; y</p>
                        <p><span className="bold">(3)</span> el cierre, total o parcial, temporario o definitivo, del Sitio; y</p></p>
                    <p><span className="bold">(III)</span> no estará obligado por el Usuario para:
                        <p><span className="bold">(1)</span> modificar, total o parcialmente, de manera temporaria o definitiva, el Sitio para
                            mantenerlo
                            actualizado; o</p>
                        <p><span className="bold">(2)</span> mantener habilitada para el Usuario una o más funcionalidades del Sitio que el
                            Administrador hubiera
                            deshabilitado debido a la modificación del Sitio durante un tiempo (determinado o
                            indeterminado)
                            posterior a la implementación de una modificación del Sitio; o</p>
                        <p><span className="bold">(3)</span> mantener disponible para el Usuario la totalidad o parte del Sitio que el Administrador
                            hubiera
                            eliminado debido a la modificación del Sitio durante un tiempo (determinado o indeterminado)
                            posterior a
                            la implementación de una modificación.</p></p>
                </p>
                <p><span className="bold">(b)</span> El Usuario:
                    <p><span className="bold">(I)</span> no estará obligado por el Administrador para aceptar, total o parcialmente, ninguna
                        modificación del
                        Sitio y/o de los TyC realizada por el Administrador; y</p>
                    <p><span className="bold">(II)</span> deberá manifestar expresamente, en el Sitio y/o por correo electrónico enviado al
                        Administrador, en
                        la oportunidad y durante el tiempo que en cada caso el Administrador determinare, haber leído,
                        comprendido y aceptado sin condiciones y totalmente la modificación de los TyC como requisito
                        previo
                        para Permanecer en el Sitio y/o realizar la Actividad en el Sitio; y</p>
                    <p><span className="bold">(III)</span> deberá abstenerse de Acceder al Sitio si no tuviere intención de cumplir con lo dispuesto
                        en el
                        sub-apartado (II); y</p>
                    <p><span className="bold">(IV)</span> no deberá Permanecer en el Sitio o realizar la Actividad en el Sitio si no hubiera cumplido
                        con lo
                        dispuesto en el sub-apartado (II).</p></p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (11). Sitios de Terceros</h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Sitio podrá en cualquier momento, temporaria o definitivamente, incluir y habilitar uno o más
                    enlaces a uno o más Sitios de Terceros.</p>
                <p><span className="bold">(b)</span> Ningún Sitio de Tercero será considerado de propiedad del Administrador o licenciado al
                    Administrador salvo indicación expresa en contrario del Administrador en el Sitio y/o por correo
                    electrónico enviado al Usuario.</p>
                <p><span className="bold">(c)</span> La inclusión, habilitación, sustitución, deshabilitación y eliminación de un enlace a un Sitio de
                    Tercero:
                    <p><span className="bold">(I)</span> será realizada por el Administrador con la finalidad de mejorar la interacción entre el
                        Usuario y el
                        Sitio durante la Permanencia en el Sitio salvo indicación expresa en contrario del Administrador
                        en el
                        Sitio y/o por correo electrónico enviado al Usuario; y</p>
                    <p><span className="bold">(II)</span> se regirá por lo dispuesto en la Cláusula Modificaciones y Otras Situaciones.</p></p>
                <p><span className="bold">(d)</span> El Usuario no estará obligado por el Administrador a:
                    <p><span className="bold">(I)</span> Acceder a ningún Sitio de Tercero; o</p>
                    <p><span className="bold">(II)</span> utilizar uno o más enlaces a un Sitio de Tercero incluidos y habilitados en el Sitio para
                        Acceder a
                        dicho Sitio de Tercero,
                        salvo indicación expresa en contrario del Administrador en el Sitio y/o por correo electrónico
                        enviado
                        al Usuario.</p></p>
                <p><span className="bold">(e)</span> Como consecuencia de lo establecido en el apartado (d):
                    <p><span className="bold">(I)</span> el Administrador no será responsable porque:
                        <p><span className="bold">(1)</span> un Sitio de Tercero:
                            <p><span className="bold">(A)</span> cumpla, total o parcialmente, de manera temporaria o definitiva, con la legislación
                                aplicable al
                                Usuario y/o a dicho Sitio de Tercero en vigencia al momento de Acceder a dicho Sitio de
                                Tercero en el
                                lugar donde el Usuario Accediere a dicho Sitio de Tercero; o</p>
                            <p><span className="bold">(B)</span> esté operativo, total o parcialmente, de manera temporaria o definitiva, al momento
                                en que el
                                Usuario intentare Acceder a dicho Sitio de Tercero; o</p>
                            <p><span className="bold">(C)</span> establezca para Acceder a dicho Sitio de Tercero requisitos del Usuario no más
                                exigentes
                                (cuantitativa y/o cualitativamente) que los requisitos establecidos en los TyC para el
                                Acceso del Sitio
                                al momento que el Usuario intentare Acceder a dicho Sitio de Tercero; o</p>
                            <p><span className="bold">(D)</span> funcione, total o parcialmente, de manera temporaria o definitiva, de manera acorde
                                con los términos
                                y condiciones de dicho Sitio de Tercero o, en su defecto, lo estipulado por la persona
                                propietaria y/o
                                administradora de dicho Sitio de Tercero; o</p>
                            <p><span className="bold">(E)</span> ofrezca contenido digital (incluyendo, sin limitación, textos, imágenes, videos,
                                sonidos, gráficos,
                                etc.) completo, exacto, actual y acorde con la funcionalidad o los objetivos de dicho
                                Sitio de Tercero o
                                que respete la letra y el espíritu de los términos y condiciones de dicho Sitio de
                                Tercero y la
                                legislación aplicable; o</p>
                            <p><span className="bold">(F)</span> posibilite una interacción entre el Usuario y dicho Sitio de Tercero no menos
                                satisfactoria
                                (cuantitativa y/o cualitativamente) que la interacción entre el Usuario y el Sitio
                                durante la
                                Permanencia en el Sitio; o</p></p>
                        <p><span className="bold">(2)</span> el Usuario:
                            <p><span className="bold">(A)</span> reúna todos los requisitos que un Sitio de Tercero estableciere para Acceder al
                                mismo; o</p>
                            <p><span className="bold">(B)</span> no sufra, de manera directa o indirecta, actual o potencialmente, temporaria o
                                definitivamente, con
                                efecto inmediato o diferido, un daño y/o perjuicio (patrimonial y/o moral) por causa de
                                Acceder a un
                                Sitio de Tercero; y</p></p>
                    </p>
                    <p><span className="bold">(II)</span> el Usuario será responsable por determinar con independencia del Administrador, por su
                        propia
                        iniciativa, a su exclusiva costa y bajo su exclusiva responsabilidad:
                        <p><span className="bold">(1)</span> la legalidad de Acceder a un Sitio de Tercero conforme a la legislación aplicable al
                            Usuario y/o a
                            dicho Sitio de Tercero en vigencia al momento de Acceder a dicho Sitio de Tercero en el
                            lugar donde el
                            Usuario tuviere intención de Acceder a dicho Sitio de Tercero; y</p>
                        <p><span className="bold">(2)</span> la necesidad o conveniencia para el Usuario y los riesgos para éste y/o terceros de
                            Acceder a un
                            Sitio de Tercero conforme a las circunstancias del Usuario al momento de Acceder a dicho
                            Sitio de
                            Tercero en el lugar donde el Usuario tuviere intención de Acceder a dicho Sitio de Tercero;
                            y</p>
                        <p><span className="bold">(3)</span> la aceptación o el rechazo de los términos y condiciones de un Sitio de Tercero.</p></p>
                </p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (12). Propiedad Intelectual</h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Sitio:
                    <p><span className="bold">(I)</span> es íntegramente de propiedad del Administrador o está licenciado al Administrador salvo
                        indicación
                        expresa en contrario del Administrador en el Sitio y/o por correo electrónico enviado al
                        Usuario; y</p>
                    <p><span className="bold">(II)</span> está protegido por la legislación sobre propiedad intelectual, sobre marcas y designaciones
                        y sobre
                        patentes de invención y modelos de utilidad en todo cuanto corresponde.</p></p>
                <p><span className="bold">(b)</span> El Usuario:
                    <p><span className="bold">(I)</span> se abstendrá de:
                        <p><span className="bold">(1)</span> almacenar en cualquier dispositivo, de cualquier forma y por cualquier causa que fuere,
                            ya sea con
                            finalidad de lucrar o no, la totalidad o parte del Sitio sin la autorización previa y
                            expresa del
                            Administrador en el Sitio y/o por correo electrónico enviado al Usuario; y</p>
                        <p><span className="bold">(2)</span> modificar, copiar, duplicar, reproducir, transmitir, circular o distribuir a cualquier
                            tercero, de
                            cualquier forma y por cualquier causa que fuere, ya sea con finalidad de lucrar o no, la
                            totalidad o
                            parte del Sitio sin la autorización previa y expresa del Administrador en el Sitio y/o por
                            correo
                            electrónico enviado al Usuario; y</p>
                        <p><span className="bold">(3)</span> atribuirse la propiedad y apropiarse, de cualquier forma y por cualquier causa que fuere,
                            ya sea con
                            finalidad de lucrar o no, de la totalidad o parte del Sitio; y</p>
                        <p><span className="bold">(4)</span> atribuir la propiedad, de cualquier forma y por cualquier causa que fuere, ya sea con
                            finalidad de
                            lucrar o no, de la totalidad o parte del Sitio a una persona distinta del Administrador;
                            y</p>
                        <p><span className="bold">(5)</span> atribuirse una licencia o permiso de uso y disponer como licenciatario o permisionario,
                            total o
                            parcialmente, de cualquier forma y por cualquier causa que fuere, ya sea con finalidad de
                            lucrar o no,
                            de la totalidad o parte del Sitio; y</p></p>
                    <p><span className="bold">(II)</span> otorgará al Administrador automáticamente al momento de transmitirlo al Sitio una licencia o
                        permiso de uso irrevocable, a perpetuidad, sin exclusividad, transferible y sin derecho a
                        compensación
                        alguna en relación con cualquier contenido de propiedad del Usuario que éste no debiere
                        abstenerse de
                        transmitir al Sitio conforme a la Cláusula Obligaciones del Usuario y que el Usuario
                        transmitiere al
                        Sitio durante la Permanencia en el Sitio; estipulándose que el Administrador no tendrá
                        obligación de dar
                        aviso previo al Usuario sobre la oportunidad y finalidad del uso de dicho contenido de parte del
                        Administrador; estipulándose, no obstante, que el Administrador no utilizará dicho contenido
                        para una
                        finalidad ilícita.</p></p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (13). Exclusión de Responsabilidad</h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Usuario reconoce y acepta que el Acceso del Sitio, la Permanencia en el Sitio y la Actividad
                    en
                    el Sitio:
                    <p><span className="bold">(I)</span> no es un deber ni una obligación del Usuario creado o impuesta, respectivamente, por el
                        Administrador; y</p>
                    <p><span className="bold">(II)</span> es realizado:
                        <p><span className="bold">(1)</span> por su propia iniciativa; y</p>
                        <p><span className="bold">(2)</span> a su exclusiva costa; y</p>
                        <p><span className="bold">(3)</span> con comprensión de los TyC; y</p>
                        <p><span className="bold">(4)</span> bajo su exclusiva responsabilidad.</p></p>
                </p>
                <p><span className="bold">(b)</span> Como consecuencia de lo establecido en el apartado (a) el Administrador no será responsable por
                    cualquier daño y/o perjuicio, patrimonial y/o moral, causado, directa o indirectamente, de manera
                    actual
                    o potencial, al Usuario como consecuencia:
                    <p><span className="bold">(I)</span> de la imposibilidad, temporaria o definitiva, de Acceder al Sitio, Permanecer en el Sitio,
                        realizar
                        la Actividad en el Sitio o Salir del Sitio, total o parcialmente, por una causa técnica o legal
                        no
                        imputable al Administrador; o</p>
                    <p><span className="bold">(II)</span> del Acceso del Sitio, la Permanencia en el Sitio, la Actividad en el Sitio o la Salida en el
                        Sitio
                        ya sea en cumplimiento o incumplimiento de los TyC; o</p>
                    <p><span className="bold">(III)</span> en relación con un Sitio de Tercero:
                        <p><span className="bold">(1)</span> de Acceder a dicho Sitio de Tercero conforme al apartado (d) de la Cláusula Sitios de
                            Terceros salvo
                            que el Acceso de dicho Sitio de Tercero hubiera ocurrido por indicación expresa del
                            Administrador en el
                            Sitio y/o por correo electrónico enviado al Usuario; estipulándose, no obstante, que el
                            Administrador no
                            será responsable si dicha indicación hubiera sido consecuencia del cumplimiento de una
                            disposición de la
                            legislación aplicable u orden recibida de una Autoridad Pública; o</p>
                        <p><span className="bold">(2)</span> del contenido de dicho Sitio de Tercero; o</p>
                        <p><span className="bold">(3)</span> de la actividad realizada en dicho Sitio de Tercero; o</p>
                        <p><span className="bold">(4)</span> del almacenamiento en el dispositivo utilizado por el Usuario para Acceder a dicho Sitio
                            de Tercero
                            y la utilización por éste de una o más Cookies de dicho Sitio de Tercero; y</p>
                        <p><span className="bold">(5)</span> de la transmisión al dispositivo utilizado por el Usuario para Acceder a dicho Sitio de
                            Tercero y
                            del almacenamiento y de la ejecución en dicho dispositivo, temporaria o definitivamente, con
                            efecto
                            inmediato o diferido, de software malicioso como consecuencia del Acceso de dicho Sitio de
                            Tercero; o</p></p>
                    <p><span className="bold">(IV)</span> de la pérdida, total o parcial, temporaria o definitiva, de la confidencialidad de una
                        Credencial
                        de Seguridad por una causa no imputable al Administrador; o</p>
                    <p><span className="bold">(V)</span> de la transmisión al dispositivo utilizado por el Usuario para Acceder al Sitio y del
                        almacenamiento
                        y de la ejecución en dicho dispositivo, temporaria o definitivamente, con efecto inmediato o
                        diferido,
                        por una causa no imputable al Administrador, de software malicioso como consecuencia del Acceso
                        del
                        Sitio, la Permanencia en el Sitio, la Actividad en el Sitio o la Salida del Sitio; o</p>
                    <p><span className="bold">(VI)</span> del incumplimiento por el Usuario, de manera temporaria o definitiva y por cualquier causa
                        que
                        fuere, de los TyC o un deber u obligación creado o impuesto por el Administrador al Usuario en
                        relación
                        con un incumplimiento por el Usuario de los TyC.</p></p>
                <p><span className="bold">(c)</span> Nada en el Sitio deberá ser interpretado por el Usuario como asesoramiento profesional de ningún
                    tipo (incluyendo, sin limitación, jurídico, contable, tributario o financiero) y, en consecuencia,
                    el
                    Usuario deberá obtener con independencia del Administrador, por su propia iniciativa, a su exclusiva
                    costa y bajo su exclusiva responsabilidad el asesoramiento profesional del tipo de que se trate que
                    el
                    Usuario considerare necesario o conveniente conforme a sus circunstancias salvo indicación expresa
                    en
                    contrario del Administrador en el Sitio y/o por correo electrónico enviado al Usuario.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (14). Privacidad y Protección de Datos Personales</h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Sitio ha sido desarrollado con respeto por la privacidad del Usuario en Internet y
                    considerando
                    el deber del Administrador de proteger, conforme a la Ley 25326, cualesquiera Datos Personales que
                    el
                    Usuario transmitiere al Sitio en relación con el Acceso del Sitio, la Permanencia en el Sitio, la
                    Actividad en el Sitio y la Salida del Sitio.</p>
                <p><span className="bold">(b)</span> Cada Acceso del Sitio automáticamente representa para el Usuario su consentimiento sin
                    condiciones
                    para que el Administrador pueda recolectar, en el Sitio y/o por correo electrónico recibido del
                    Usuario,
                    uno o más Datos Personales con las siguientes finalidades salvo indicación expresa en contrario del
                    Administrador en el Sitio y/o por correo electrónico enviado al Usuario:
                    <p><span className="bold">(I)</span> mejorar la interacción entre el Usuario y el Sitio durante la Permanencia en el Sitio; y</p>
                    <p><span className="bold">(II)</span> elaborar estadísticas anónimas (es decir, no susceptibles de posibilitar la identificación
                        del
                        Usuario) del Sitio; y</p>
                    <p><span className="bold">(III)</span> cumplir una orden de una Autoridad Pública recibida por el Administrador.</p></p>
                <p><span className="bold">(c)</span> El Administrador deberá obtener del Usuario, en el Sitio y/o por correo electrónico recibido del
                    Usuario, el consentimiento sin condiciones del Usuario para guardar una o más Cookies del Sitio en
                    el
                    dispositivo utilizado por el Usuario para Acceder al Sitio y utilizar dichas Cookies del Sitio antes
                    de
                    guardar éstas en dicho dispositivo.</p>
                <p><span className="bold">(d)</span> El Usuario:
                    <p><span className="bold">(I)</span> podrá en cualquier momento durante la Permanencia en el Sitio comunicar al Administrador en
                        el Sitio
                        su negativa sin condiciones a:
                        <p><span className="bold">(1)</span> suministrar uno o más Datos Personales al Administrador conforme al apartado (b); y/o</p>
                        <p><span className="bold">(2)</span> permitir el almacenamiento y la utilización de una o más Cookies del Sitio conforme al
                            apartado (c);
                            y</p></p>
                    <p><span className="bold">(II)</span> reconoce y acepta que la interacción entre el Usuario y el Sitio durante la Permanencia en
                        el Sitio
                        podría ser menos satisfactoria (cuantitativa y/o cualitativamente) que lo sería por el contrario
                        si:
                        <p><span className="bold">(1)</span> comunicare una negativa conforme al sub-apartado (I); o</p>
                        <p><span className="bold">(2)</span> suministrare Datos Personales incompletos, inexactos o falsos a los fines del apartado
                            (b).</p></p>
                </p>
                <p><span className="bold">(e)</span> El Administrador almacenará los Datos Personales en una base de datos cuya administración será
                    responsabilidad exclusiva del Administrador en el domicilio indicado en la Cláusula Domicilio
                    Especial.</p>
                <p><span className="bold">(f)</span> Los Datos Personales que el Administrador recolectare conforme al apartado (b) podrán ser
                    almacenados, procesados y transferidos exclusivamente por:
                    <p><span className="bold">(I)</span> el Administrador; y</p>
                    <p><span className="bold">(II)</span> cada persona humana o jurídica con la que el Administrador celebrare un contrato de
                        transferencia o
                        cesión de uno o más Datos Personales; y</p>
                    <p><span className="bold">(III)</span> cada Autoridad Pública que requiriere al Administrador la transferencia o cesión de uno o
                        más
                        Datos Personales por resolución judicial y cuando medien razones fundadas relativas a la
                        seguridad
                        pública, la defensa nacional o la salud pública.</p></p>
                <p><span className="bold">(g)</span> Conforme a la Ley 25326 el Usuario podrá solicitar al Administrador respecto de uno o más Datos
                    Personales:
                    <p><span className="bold">(I)</span> el acceso gratuito a dichos Datos Personales cada 6 o más meses aniversario continuos desde
                        la fecha
                        del último acceso solicitado por el Usuario salvo que demostrare tener un interés legítimo en
                        acceder a
                        dichos Datos Personales antes del transcurso de 6 meses aniversario continuos desde la fecha del
                        último
                        acceso solicitado por el Usuario; y/o</p>
                    <p><span className="bold">(II)</span> la actualización de dichos Datos Personales si hubieran perdido vigencia por haber cambiado
                        las
                        circunstancias del Usuario; y/o</p>
                    <p><span className="bold">(III)</span> la rectificación de dichos Datos Personales si fueren inexactos o estuvieren incompletos;
                        y/o</p>
                    <p><span className="bold">(IV)</span> el bloqueo de dichos Datos Personales; o</p>
                    <p><span className="bold">(V)</span> la supresión de dichos Datos Personales.</p></p>
                <p><span className="bold">(h)</span> Cada solicitud del Usuario conforme al apartado (g) deberá ser efectuada mediante:
                    <p><span className="bold">(I)</span> una carta documento si el Usuario solicitare acceder a uno o más Datos Personales; o</p>
                    <p><span className="bold">(II)</span> una carta simple, acompañada de una fotocopia simple de su Documento Nacional de Identidad o
                        Pasaporte vigente, si el Usuario solicitare la actualización, la rectificación, el bloqueo o la
                        supresión de uno o más Datos Personales.</p></p>
                <p><span className="bold">(i)</span> El Usuario deberá entregar o causar que se entregue la comunicación correspondiente según el
                    apartado (h) únicamente en el domicilio del Administrador indicado en la Cláusula Domicilio
                    Especial.</p>
                <p><span className="bold">(j)</span> El correo electrónico del Administrador indicado en la Cláusula Definiciones no es un domicilio
                    electrónico y, en consecuencia, cualquier correo electrónico conteniendo o adjuntando una
                    notificación,
                    una comunicación o un emplazamiento que se enviare a aquel correo electrónico no deberá considerarse
                    enviado al Administrador ni recibido por el Administrador a ningún efecto de la notificación o
                    comunicación o del emplazamiento de que se trate.</p>
                <p><span className="bold">(k)</span> El Administrador:
                    <p><span className="bold">(I)</span> no estará obligado a responder favorablemente:
                        <p><span className="bold">(1)</span> una solicitud de acceso, rectificación y/o supresión de uno o más Datos Personales
                            recibida del
                            Usuario conforme al apartado (g) si el cumplimiento con la solicitud de que se trate
                            afectare la
                            protección de la defensa de la Nación, del orden y la seguridad públicos o de los derechos e
                            intereses
                            de terceros; o</p>
                        <p><span className="bold">(2)</span> una solicitud de acceso de uno o más Datos Personales recibida del Usuario conforme al
                            apartado (g)
                            sub-apartado (I) si dicha solicitud no estuviere fechada por lo menos 6 (seis) meses después
                            de la fecha
                            de la última solicitud de acceso de Datos Personales que el Administrador hubiera recibido
                            del Usuario
                            conforme al apartado (g) sub-apartado (I) salvo que el Usuario demostrare razonablemente al
                            Administrador (a criterio exclusivo del Administrador) que tiene un interés legítimo para
                            acceder a los
                            Datos Personales de que se trate antes de transcurrir 6 (seis) meses desde de la fecha de
                            aquella última
                            solicitud de acceso; o</p>
                        <p><span className="bold">(3)</span> una solicitud de supresión de uno o más Datos Personales recibida del Usuario conforme al
                            apartado
                            (g) sub-apartado (V) si la supresión solicitada pudiere causar perjuicios a derechos o
                            intereses
                            legítimos de terceros o impidiere al Administrador cumplir una obligación legal de conservar
                            los Datos
                            Personales de que se trate; y</p></p>
                    <p><span className="bold">(II)</span> informará los fundamentos de cada negativa conforme al sub-apartado (I) mediante una
                        comunicación
                        escrita dirigida al domicilio que el Usuario hubiera informado en la solicitud rechazada de que
                        se
                        trate.</p></p>
                <p><span className="bold">(l)</span> La AAIP, en su carácter de Órgano de Control de la Ley 25326, tiene la atribución de atender las
                    denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento
                    de
                    las normas vigentes en materia de protección de Datos Personales.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>
                CLÁUSULA (15). Comunicaciones
            </h3>
            <SectionText>
                <p><span className="bold">(a)</span> El Usuario podrá comunicarse con el Administrador:
                    <p><span className="bold">(I)</span> en el Sitio; o</p>
                    <p><span className="bold">(II)</span> sólo durante el tiempo que razones técnicas le impidieren transmitir en el Sitio la
                        comunicación al
                        Administrador y sin perjuicio de lo dispuesto en el apartado (j) de la Cláusula Privacidad y
                        Protección
                        de Datos Personales, por correo electrónico enviado al correo electrónico del Administrador
                        indicado en
                        la Cláusula Definiciones; o</p>
                    <p><span className="bold">(III)</span> sólo con la finalidad establecida en el apartado (g) de la Cláusula Privacidad y Protección
                        de
                        Datos Personales, de la forma indicada en el apartado (h) de la Cláusula Privacidad y Protección
                        de
                        Datos Personales.</p></p>
                <p><span className="bold">(b)</span> El Administrador podrá comunicarse con el Usuario:
                    <p><span className="bold">(I)</span> en el Sitio; y/o</p>
                    <p><span className="bold">(II)</span> por correo electrónico enviado al correo electrónico que el Usuario hubiera suministrado al
                        Administrador en el Sitio; y</p>
                    <p><span className="bold">(IV)</span> sólo en respuesta a una solicitud del Usuario formulada conforme al apartado (g) de la
                        Cláusula
                        Privacidad y Protección de Datos Personales, por comunicación escrita dirigida al domicilio que
                        el
                        Usuario hubiera indicado en la solicitud de que se trate.</p></p>
                <p><span className="bold">(c)</span> Las comunicaciones entre el Usuario y el Administrador no serán confidenciales respecto del
                    Administrador y el Usuario y serán confidenciales respecto de toda otra persona humana o jurídica
                    salvo
                    una Autoridad Pública en ejercicio de sus funciones.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (16). Cesión</h3>
            <SectionText>
                <p>El Usuario no se obligará a ceder ni cederá a tercero alguno:
                    <p><span className="bold">(a)</span> su posición contractual en los TyC; o</p>
                    <p><span className="bold">(b)</span> cualquiera de las obligaciones que le atribuyen los TyC o de los derechos que pudiere tener
                        frente
                        al Administrador por causa de los TyC o la legislación aplicable al Sitio.</p></p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (17). Validez</h3>
            <SectionText>
                <p>La invalidez de una o más Cláusulas (pero no de los TyC en su totalidad) que sobrevenga después de su
                    publicación en el Sitio por una causa que no fuere imputable al Administrador o al Usuario o a ambos
                    no
                    afectará la validez de las restantes Cláusulas.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (18). Domicilio Especial</h3>
            <SectionText>
                <p>El Administrador constituye domicilio en la siguiente dirección: Pergamino 375 PA, Ciudad Autónoma de
                    Buenos Aires.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (19). Ley Aplicable</h3>
            <SectionText>
                <p>Los TyC se rigen exclusivamente por la ley de la República Argentina.</p>
            </SectionText>
        </Section>
        <Section>
            <h3>CLÁUSULA (20). Tribunales Judiciales Competentes</h3>
            <SectionText>
                <p>Toda cuestión (litigiosa o no) relacionada con los TyC será resuelta exclusivamente por los
                    tribunales
                    judiciales competentes por razón de la materia con asiento en la Ciudad Autónoma de Buenos
                    Aires.</p>
            </SectionText>
        </Section>
    </MainContainer>
)
