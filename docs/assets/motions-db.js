/* ============================================================================
   E.L.I.T.E. 2026 — Official Bilingual Debate Motions Database (200 Topics)
   140 Mundial (70%) · 60 Colombia (30%) · Balanced 50/50 Defend vs Attack
   ============================================================================ */
(function (global) {
  'use strict';

  const ELITE_MOTIONS_DB = [
    // =========================================================================
    // 001 – 031: 31 OFFICIAL DEFAULT TOURNAMENT SLOTS (R1–R3, QF, SF, GF)
    // =========================================================================
    {
      id: 'M001', num: 1, defaultSlot: 'R1:1', scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Deberían los colegios permitir el uso regulado de teléfonos inteligentes como herramienta pedagógica, o prohibirlos por completo en la jornada escolar?',
      en: 'Should schools allow the regulated use of smartphones as a pedagogical tool, or ban them completely during the school day?'
    },
    {
      id: 'M002', num: 2, defaultSlot: 'R1:2', scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería priorizarse la regulación estatal estricta de la inteligencia artificial frente a la autorregulación de la industria tecnológica para no frenar la innovación?',
      en: 'Should strict government regulation of artificial intelligence take priority over industry self-regulation designed to avoid slowing innovation?'
    },
    {
      id: 'M003', num: 3, defaultSlot: 'R1:3', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia mantener la exploración de petróleo y gas para financiar su transición social y energética, o detener nuevos contratos desde ya?',
      en: 'Should Colombia maintain oil and gas exploration to finance its social and energy transition, or halt new contracts immediately?'
    },
    {
      id: 'M004', num: 4, defaultSlot: 'R1:4', scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían las plataformas digitales moderar activamente el contenido político polémico o limitarse a garantizar la libertad de expresión sin intervención editorial?',
      en: 'Should digital platforms actively moderate controversial political content, or limit themselves to guaranteeing free expression without editorial intervention?'
    },
    {
      id: 'M005', num: 5, defaultSlot: 'R1:5', scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Es mejor reemplazar los subsidios focalizados tradicionales por una renta básica universal, o mantener ayudas condicionadas a población vulnerable?',
      en: 'Is it better to replace traditional targeted subsidies with a universal basic income, or maintain conditional assistance for vulnerable populations?'
    },
    {
      id: 'M006', num: 6, defaultSlot: 'R1:6', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es más efectivo financiar directamente a las universidades públicas o ampliar créditos y becas para que el estudiante elija entre universidad pública y privada?',
      en: 'Is it more effective to directly fund public universities in Colombia, or expand loans and scholarships so students can choose between public and private institutions?'
    },
    {
      id: 'M007', num: 7, defaultSlot: 'R1:7', scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Debería la energía nuclear expandirse como pilar de la transición climática o descartarse en favor exclusivo de energías renovables?',
      en: 'Should nuclear energy be expanded as a pillar of the climate transition, or phased out exclusively in favor of renewable energy sources?'
    },
    {
      id: 'M008', num: 8, defaultSlot: 'R1:8', scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Justifican las ganancias en seguridad ciudadana el uso de cámaras con reconocimiento facial en espacios públicos frente al derecho a la privacidad?',
      en: 'Do public safety gains justify the use of facial recognition cameras in public spaces over the individual right to privacy?'
    },
    {
      id: 'M009', num: 9, defaultSlot: 'R2:1', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe priorizar Colombia la salida negociada con todos los grupos armados ilegales o condicionar cualquier diálogo a un cese previo y verificación estricta?',
      en: 'Should Colombia prioritize negotiated settlements with all illegal armed groups, or condition any talks on a prior ceasefire and strict verification?'
    },
    {
      id: 'M010', num: 10, defaultSlot: 'R2:2', scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Debería estandarizarse la semana laboral de cuatro días o mantenerse el esquema de cinco días con flexibilidad horaria por sector?',
      en: 'Should the four-day workweek be standardized, or should the five-day model be maintained with sector-based schedule flexibility?'
    },
    {
      id: 'M011', num: 11, defaultSlot: 'R2:3', scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían los museos internacionales repatriar piezas arqueológicas a sus países de origen o conservarlas bajo acuerdos de préstamo y acceso global compartido?',
      en: 'Should international museums repatriate archaeological artifacts to their countries of origin, or preserve them under shared global loan and access agreements?'
    },
    {
      id: 'M012', num: 12, defaultSlot: 'R2:4', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Conviene que el sistema de salud colombiano sea administrado en su totalidad por el Estado o mantener un modelo mixto con aseguradoras privadas reguladas?',
      en: 'Should Colombia’s healthcare system be administered entirely by the State, or maintain a mixed model with regulated private insurers?'
    },
    {
      id: 'M013', num: 13, defaultSlot: 'R2:5', scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Es más justo fijar topes legales al precio de los alquileres en grandes ciudades o incentivar la construcción privada para ampliar la oferta de vivienda?',
      en: 'Is it fairer to impose legal rent caps in major cities, or incentivize private construction to expand housing supply?'
    },
    {
      id: 'M014', num: 14, defaultSlot: 'R2:6', scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería ser obligatorio el voto en las democracias para fortalecer la legitimidad, o mantenerse voluntario para respetar la libertad de abstención?',
      en: 'Should voting be compulsory in democracies to strengthen legitimacy, or remain voluntary to respect the freedom to abstain?'
    },
    {
      id: 'M015', num: 15, defaultSlot: 'R2:7', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería mantenerse el examen Saber 11 (ICFES) como criterio principal de acceso universitario o complementarse con admisiones propias y trayectorias escolares?',
      en: 'Should the Saber 11 (ICFES) exam remain the main university admission criterion in Colombia, or be complemented by institutional admissions and school trajectories?'
    },
    {
      id: 'M016', num: 16, defaultSlot: 'R2:8', scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Deberían los gobiernos invertir fondos públicos en exploración espacial avanzada o destinar esos recursos exclusivamente a resolver necesidades terrestres inmediatas?',
      en: 'Should governments invest public funds in advanced space exploration, or allocate those resources exclusively to immediate terrestrial needs?'
    },
    {
      id: 'M017', num: 17, defaultSlot: 'R3:1', scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Es más efectivo combatir el cambio climático mediante impuestos al carbono o mediante subsidios directos a tecnologías limpias?',
      en: 'Is it more effective to combat climate change through carbon taxes, or through direct subsidies for clean technologies?'
    },
    {
      id: 'M018', num: 18, defaultSlot: 'R3:2', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia aumentar la autonomía fiscal de departamentos y municipios o mantener una distribución centralizada desde el gobierno nacional?',
      en: 'Should Colombia increase fiscal autonomy for departments and municipalities, or maintain centralized budget distribution from the national government?'
    },
    {
      id: 'M019', num: 19, defaultSlot: 'R3:3', scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Debería permitirse la edición genética en humanos para erradicar enfermedades hereditarias graves o prohibirse por sus riesgos éticos y de desigualdad?',
      en: 'Should human gene editing be permitted to eradicate severe hereditary diseases, or prohibited due to its ethical risks and inequality concerns?'
    },
    {
      id: 'M020', num: 20, defaultSlot: 'R3:4', scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían los países aplicar aranceles proteccionistas para defender su industria local o sostener tratados de libre comercio sin barreras?',
      en: 'Should countries impose protectionist tariffs to defend domestic industries, or uphold barrier-free trade agreements?'
    },
    {
      id: 'M021', num: 21, defaultSlot: 'R3:5', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe prohibirse toda actividad agropecuaria tradicional en zonas de páramo o permitir prácticas sostenibles reguladas para proteger el sustento campesino?',
      en: 'Should all traditional farming be banned in Colombian páramo ecosystems, or should regulated sustainable practices be permitted to protect rural livelihoods?'
    },
    {
      id: 'M022', num: 22, defaultSlot: 'R3:6', scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Es preferible la educación estandarizada con evaluaciones nacionales únicas o un currículo flexible adaptado a las capacidades e intereses de cada estudiante?',
      en: 'Is standardized education with uniform national assessments preferable to a flexible curriculum tailored to each student’s abilities and interests?'
    },
    {
      id: 'M023', num: 23, defaultSlot: 'R3:7', scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían los deportes profesionales permitir el uso de tecnología avanzada (como el VAR y análisis biométrico total) o limitar su intervención para preservar el criterio humano?',
      en: 'Should professional sports embrace advanced officiating and biometric technology such as VAR, or limit its intervention to preserve human judgment?'
    },
    {
      id: 'M024', num: 24, defaultSlot: 'R3:8', scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Deberían los países ricos priorizar la recepción directa de migrantes y refugiados o financiar programas de estabilización e integración en los países vecinos de origen?',
      en: 'Should wealthy nations prioritize directly resettling migrants and refugees, or fund stabilization and integration programs in neighboring countries of origin?'
    },
    {
      id: 'M025', num: 25, defaultSlot: 'QF:1', scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Es compatible el crecimiento económico continuo con la sostenibilidad ambiental, o deben las economías avanzadas adoptar metas de desaceleración del consumo?',
      en: 'Is continuous economic growth compatible with environmental sustainability, or must advanced economies adopt deliberate consumption-reduction targets?'
    },
    {
      id: 'M026', num: 26, defaultSlot: 'QF:2', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe fortalecerse el pilar público de pensiones (Colpensiones) como eje principal del sistema o incentivarse el ahorro individual en fondos privados?',
      en: 'Should Colombia strengthen the public pension pillar (Colpensiones) as the core of the system, or prioritize individual savings in private pension funds?'
    },
    {
      id: 'M027', num: 27, defaultSlot: 'QF:3', scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería obligarse por ley a las empresas tecnológicas a abrir el código de sus algoritmos de recomendación o protegerlos como propiedad intelectual?',
      en: 'Should technology companies be legally required to open-source their recommendation algorithms, or allowed to protect them as intellectual property?'
    },
    {
      id: 'M028', num: 28, defaultSlot: 'QF:4', scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Debería eliminarse el derecho de veto en el Consejo de Seguridad de la ONU o mantenerse como mecanismo para evitar conflictos directos entre grandes potencias?',
      en: 'Should the veto power in the UN Security Council be abolished, or preserved as a safeguard against direct conflict among major powers?'
    },
    {
      id: 'M029', num: 29, defaultSlot: 'SF:1', scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Debe prevalecer el principio de no intervención y soberanía nacional o la responsabilidad internacional de intervenir ante crisis humanitarias graves?',
      en: 'Should the principle of non-intervention and national sovereignty prevail over the international responsibility to intervene in severe humanitarian crises?'
    },
    {
      id: 'M030', num: 30, defaultSlot: 'SF:2', scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia priorizar la inversión pública en infraestructura física (vías, trenes y puertos) o en ciencia, tecnología y capital humano para impulsar su desarrollo?',
      en: 'Should Colombia prioritize public investment in physical infrastructure (roads, rail, and ports), or in science, technology, and human capital to drive development?'
    },
    {
      id: 'M031', num: 31, defaultSlot: 'GF:1', scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Es la democracia liberal tradicional el mejor sistema para responder a las crisis del siglo XXI, o requiere reformas estructurales profundas hacia modelos más tecnocráticos o participativos?',
      en: 'Is traditional liberal democracy the best system to address twenty-first-century crises, or does it require deep structural reform toward more technocratic or participatory models?'
    },

    // =========================================================================
    // 032 – 055: TECNOLOGÍA E INTELIGENCIA ARTIFICIAL (MUNDIAL · 24)
    // =========================================================================
    {
      id: 'M032', num: 32, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían prohibirse las redes sociales a menores de 16 años por ley o delegar el control exclusivamente a la supervisión familiar y la educación digital?',
      en: 'Should social media be banned by law for minors under 16, or left exclusively to parental supervision and digital literacy education?'
    },
    {
      id: 'M033', num: 33, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían las obras creadas con asistencia sustancial de inteligencia artificial recibir protección de derechos de autor o permanecer en el dominio público?',
      en: 'Should works created with substantial artificial intelligence assistance receive copyright protection, or remain in the public domain?'
    },
    {
      id: 'M034', num: 34, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los gobiernos imponer un impuesto especial a las empresas que reemplacen trabajadores por automatización o incentivar libremente la adopción robótica?',
      en: 'Should governments levy a special tax on companies that replace human workers with automation, or allow unrestricted adoption of robotics?'
    },
    {
      id: 'M035', num: 35, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los vehículos totalmente autónomos priorizar siempre la seguridad de sus pasajeros o programarse para minimizar el número total de víctimas en un accidente?',
      en: 'Should fully autonomous vehicles always prioritize passenger safety, or be programmed to minimize the total number of casualties in an accident?'
    },
    {
      id: 'M036', num: 36, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería eliminarse el anonimato en las redes sociales para frenar el acoso y la desinformación, o preservarse para proteger a disidentes y denunciantes?',
      en: 'Should anonymity on social media be eliminated to curb harassment and disinformation, or preserved to protect dissidents and whistleblowers?'
    },
    {
      id: 'M037', num: 37, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los Estados crear monedas digitales de bancos centrales para modernizar las finanzas o evitarlas por los riesgos de vigilancia estatal?',
      en: 'Should states launch central bank digital currencies to modernize finance, or avoid them due to risks of state surveillance?'
    },
    {
      id: 'M038', num: 38, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería exigirse por ley que todo contenido audiovisual generado por IA lleve marcas de agua obligatorias, o permitir su uso libre en arte y publicidad?',
      en: 'Should all AI-generated audiovisual content be legally required to carry mandatory watermarks, or allowed freely in art and advertising?'
    },
    {
      id: 'M039', num: 39, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los gobiernos dividir por ley a las grandes corporaciones tecnológicas para fomentar la competencia o regularlas sin fragmentar sus ecosistemas integrados?',
      en: 'Should governments break up major technology corporations by law to foster competition, or regulate them without dismantling their integrated ecosystems?'
    },
    {
      id: 'M040', num: 40, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Es ético utilizar modelos de inteligencia artificial como apoyo en decisiones judiciales de fianza y riesgo de reincidencia, o deben ser decisiones exclusivamente humanas?',
      en: 'Is it ethical to use artificial intelligence models to assist judicial bail and recidivism risk assessments, or must such decisions remain strictly human?'
    },
    {
      id: 'M041', num: 41, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería prohibirse el desarrollo de armas autónomas letales a nivel internacional o regularse bajo protocolos militares estrictos ante la inevitable carrera tecnológica?',
      en: 'Should the development of lethal autonomous weapons be banned internationally, or regulated under strict military protocols given inevitable technological competition?'
    },
    {
      id: 'M042', num: 42, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería garantizarse el acceso gratuito a internet de banda ancha como un derecho humano básico financiado por el Estado o mantenerse bajo provisión comercial subsidiada?',
      en: 'Should free broadband internet be guaranteed as a state-funded basic human right, or remain under subsidized commercial provision?'
    },
    {
      id: 'M043', num: 43, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los colegios permitir el uso abierto de asistentes de IA en tareas y exámenes escritos o exigir evaluaciones presenciales sin asistencia tecnológica?',
      en: 'Should schools permit open use of AI assistants in written assignments and exams, or require in-person assessments without technological assistance?'
    },
    {
      id: 'M044', num: 44, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían las empresas de tecnología pagar compensaciones directas a los usuarios por el uso comercial de sus datos personales o mantener servicios gratuitos financiados por publicidad?',
      en: 'Should technology companies pay users direct compensation for commercial use of their personal data, or maintain free ad-supported services?'
    },
    {
      id: 'M045', num: 45, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería prohibirse la publicidad hipersegmentada basada en datos conductuales o permitirse con consentimiento explícito del consumidor?',
      en: 'Should hyper-targeted advertising based on behavioral data be banned, or permitted with explicit consumer consent?'
    },
    {
      id: 'M046', num: 46, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían permitirse los implantes neuronales de mejora cognitiva en personas sanas o restringirse únicamente a fines médicos y de rehabilitación?',
      en: 'Should neural implants for cognitive enhancement be permitted in healthy individuals, or restricted strictly to medical and rehabilitation purposes?'
    },
    {
      id: 'M047', num: 47, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Es más beneficioso que las criptomonedas sean reguladas como activos financieros tradicionales o que conserven su naturaleza descentralizada con mínima intervención estatal?',
      en: 'Is it more beneficial for cryptocurrencies to be regulated like traditional financial assets, or retain their decentralized nature with minimal state intervention?'
    },
    {
      id: 'M048', num: 48, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los medios periodísticos estar obligados a revelar cuando una noticia fue redactada con IA o evaluarse únicamente por la veracidad del resultado final?',
      en: 'Should news outlets be required to disclose when an article was drafted with AI, or judged solely on the accuracy of the final reporting?'
    },
    {
      id: 'M049', num: 49, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los Estados exigir “puertas traseras” judiciales en el cifrado de extremo a extremo para investigar delitos graves o defender el cifrado inviolable?',
      en: 'Should states mandate judicial backdoors in end-to-end encryption to investigate serious crimes, or uphold unbreakable encryption?'
    },
    {
      id: 'M050', num: 50, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería reconocerse el “derecho al olvido digital” absoluto en motores de búsqueda o prevalecer el interés público y el archivo histórico en línea?',
      en: 'Should an absolute "right to be forgotten" be recognized on search engines, or should the public interest and online historical record prevail?'
    },
    {
      id: 'M051', num: 51, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería legalizarse el uso de robots cuidadores autónomos en residencias de adultos mayores o limitarse a herramientas de apoyo siempre bajo cuidado humano?',
      en: 'Should autonomous care robots be deployed in eldercare facilities, or restricted to support tools operating strictly under human caregiving?'
    },
    {
      id: 'M052', num: 52, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían entrenarse los modelos abiertos de IA libremente con datos públicos de internet o exigir licencias previas y remuneradas a cada autor y editorial?',
      en: 'Should open AI models be allowed to train freely on publicly available web data, or required to obtain paid prior licenses from every author and publisher?'
    },
    {
      id: 'M053', num: 53, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Debería ser obligatorio que los videojuegos eliminen las cajas de botín pagas (“loot boxes”) por asemejarse a apuestas o basta con advertencias de edad y control parental?',
      en: 'Should video games be legally required to remove paid loot boxes as akin to gambling, or are age labels and parental controls sufficient?'
    },
    {
      id: 'M054', num: 54, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Deberían los gobiernos imponer el derecho legal a reparar todos los dispositivos electrónicos o permitir diseños cerrados que optimizan seguridad y miniaturización?',
      en: 'Should governments enforce a legal right to repair all electronic devices, or allow closed designs that optimize security and miniaturization?'
    },
    {
      id: 'M055', num: 55, scope: 'Mundial', category: 'Tecnología e IA',
      es: '¿Es preferible impulsar ciudades inteligentes monitoreadas por sensores en tiempo real para mejorar la eficiencia urbana o limitar la captura masiva de datos ciudadanos?',
      en: 'Is it preferable to build smart cities monitored by real-time sensors to improve urban efficiency, or limit mass collection of civic data?'
    },

    // =========================================================================
    // 056 – 075: POLÍTICA, DEMOCRACIA Y JUSTICIA (MUNDIAL · 20)
    // =========================================================================
    {
      id: 'M056', num: 56, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería reducirse la edad mínima para votar a los 16 años en elecciones nacionales o mantenerse en los 18 años como umbral de mayoría de edad?',
      en: 'Should the minimum voting age in national elections be lowered to 16, or kept at 18 as the threshold of legal adulthood?'
    },
    {
      id: 'M057', num: 57, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían existir límites estrictos de reelección para congresistas y parlamentarios o permitir que los votantes decidan libremente su continuidad?',
      en: 'Should strict term limits apply to members of parliament and congress, or should voters remain free to re-elect experienced legislators?'
    },
    {
      id: 'M058', num: 58, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Son los referendos populares directos un instrumento que fortalece la democracia o un mecanismo riesgoso que simplifica decisiones técnicas complejas?',
      en: 'Do direct popular referendums strengthen democracy, or pose a risk by oversimplifying complex technical policy choices?'
    },
    {
      id: 'M059', num: 59, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían financiarse las campañas electorales exclusivamente con fondos públicos para garantizar equidad o permitirse donaciones privadas transparentes?',
      en: 'Should election campaigns be financed exclusively with public funds to ensure fairness, or allow transparent private donations?'
    },
    {
      id: 'M060', num: 60, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Es más eficaz el sistema parlamentario para garantizar gobernabilidad estable o el sistema presidencialista para ofrecer liderazgo directo y rendición de cuentas?',
      en: 'Is a parliamentary system more effective at ensuring stable governance, or does a presidential system offer stronger direct leadership and accountability?'
    },
    {
      id: 'M061', num: 61, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían establecerse cuotas obligatorias de representación juvenil y de género en parlamentos o confiar en procesos abiertos basados únicamente en votos?',
      en: 'Should mandatory youth and gender quotas be established in parliaments, or should representation rely solely on open electoral competition?'
    },
    {
      id: 'M062', num: 62, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería priorizar el sistema penal la justicia restaurativa y la reinserción social o penas privativas de libertad más severas como mecanismo de disuasión?',
      en: 'Should criminal justice systems prioritize restorative justice and social reintegration, or harsher prison sentences as a deterrent?'
    },
    {
      id: 'M063', num: 63, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían los jueces de altas cortes ser elegidos por voto popular para ganar legitimidad democrática o designados por mérito técnico e independencia judicial?',
      en: 'Should high court judges be elected by popular vote for democratic legitimacy, or appointed through technical merit to preserve judicial independence?'
    },
    {
      id: 'M064', num: 64, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería adoptarse el voto electrónico remoto por internet para aumentar la participación o mantenerse el voto presencial en papel por seguridad y trazabilidad?',
      en: 'Should remote online voting be adopted to boost turnout, or should in-person paper ballots be maintained for security and auditability?'
    },
    {
      id: 'M065', num: 65, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Es legítima la desobediencia civil pacífica frente a leyes percibidas como injustas en una democracia constitucional, o debe respetarse siempre la vía institucional?',
      en: 'Is peaceful civil disobedience legitimate against laws perceived as unjust in a constitutional democracy, or must institutional channels always be respected?'
    },
    {
      id: 'M066', num: 66, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían prohibirse legalmente los partidos políticos con ideologías extremistas para proteger la democracia o permitirse para evitar censura política?',
      en: 'Should political parties with extremist ideologies be legally banned to defend democracy, or permitted to avoid political censorship?'
    },
    {
      id: 'M067', num: 67, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería existir una edad máxima de retiro obligatorio para ocupar altos cargos políticos o evaluar únicamente la capacidad y el respaldo electoral?',
      en: 'Should there be a mandatory maximum age limit for holding high political office, or should eligibility depend solely on capability and voter support?'
    },
    {
      id: 'M068', num: 68, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían los Estados despenalizar el consumo adulto de drogas blandas bajo regulación sanitaria o mantener su prohibición penal para proteger la salud pública?',
      en: 'Should states decriminalize adult use of soft drugs under health regulation, or maintain criminal prohibition to protect public health?'
    },
    {
      id: 'M069', num: 69, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían los juicios penales de alto interés público transmitirse en vivo por televisión e internet o mantenerse cerrados para evitar juicios mediáticos?',
      en: 'Should high-profile criminal trials be livestreamed to the public for transparency, or kept off-camera to prevent trial by media?'
    },
    {
      id: 'M070', num: 70, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería ser obligatorio un servicio cívico o social de seis meses para todos los jóvenes o mantenerse como una opción estrictamente voluntaria?',
      en: 'Should a six-month civic or community service period be mandatory for all young citizens, or remain strictly voluntary?'
    },
    {
      id: 'M071', num: 71, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían reemplazarse parcialmente los senados políticos por asambleas ciudadanas elegidas por sorteo para reducir la polarización partidista?',
      en: 'Should political upper chambers be partially replaced by citizen assemblies chosen by lot to reduce partisan polarization?'
    },
    {
      id: 'M072', num: 72, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería permitirse la gestión privada de centros penitenciarios bajo metas de reinserción o debe el sistema carcelario ser exclusivamente estatal?',
      en: 'Should private management of correctional facilities be allowed under rehabilitation benchmarks, or must prisons remain exclusively state-run?'
    },
    {
      id: 'M073', num: 73, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería penalizarse legalmente la difusión deliberada de noticias falsas en periodos electorales o evitarse leyes que puedan usarse para silenciar críticos?',
      en: 'Should the deliberate spread of fake news during election periods be criminally penalized, or should laws risking political censorship be avoided?'
    },
    {
      id: 'M074', num: 74, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Deberían los gobiernos garantizar inmunidad parlamentaria amplia para proteger la independencia legislativa o restringirla para combatir la impunidad?',
      en: 'Should governments maintain broad parliamentary immunity to protect legislative independence, or restrict it to combat impunity?'
    },
    {
      id: 'M075', num: 75, scope: 'Mundial', category: 'Política y Democracia',
      es: '¿Debería abolirse el sistema de jurados ciudadanos en juicios penales en favor de jueces profesionales o conservarse como garantía de justicia comunitaria?',
      en: 'Should citizen jury trials in criminal cases be replaced by professional judges, or preserved as a safeguard of community justice?'
    },

    // =========================================================================
    // 076 – 095: ECONOMÍA, FINANZAS Y TRABAJO (MUNDIAL · 20)
    // =========================================================================
    {
      id: 'M076', num: 76, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Debería implementarse un impuesto global mínimo sobre las grandes fortunas personales o permitir que cada país defina su propia política tributaria competitiva?',
      en: 'Should a global minimum wealth tax on extreme personal fortunes be enacted, or should each nation set its own competitive tax policy?'
    },
    {
      id: 'M077', num: 77, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Es más beneficioso para la productividad el teletrabajo permanente como derecho laboral o el trabajo presencial para fortalecer la colaboración y cultura de equipo?',
      en: 'Is permanent remote work as a labor right better for productivity, or is in-office work superior for collaboration and organizational culture?'
    },
    {
      id: 'M078', num: 78, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían los conductores y repartidores de plataformas digitales ser clasificados como empleados formales con prestaciones o como trabajadores independientes flexibles?',
      en: 'Should gig-economy drivers and couriers be classified as formal employees with full benefits, or as flexible independent contractors?'
    },
    {
      id: 'M079', num: 79, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Debería eliminarse progresivamente el dinero en efectivo en favor de pagos 100 % digitales o preservarse el efectivo para proteger la inclusión y la privacidad?',
      en: 'Should physical cash be phased out in favor of 100% digital payments, or preserved to safeguard financial inclusion and privacy?'
    },
    {
      id: 'M080', num: 80, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían los bancos centrales priorizar estrictamente el control de la inflación aunque desacelere el empleo, o equilibrar la inflación con metas de pleno empleo?',
      en: 'Should central banks strictly prioritize inflation control even at the cost of slower job growth, or balance inflation against full-employment targets?'
    },
    {
      id: 'M081', num: 81, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían existir topes legales a la brecha salarial entre el director ejecutivo y el trabajador promedio de una empresa o dejar las remuneraciones al mercado?',
      en: 'Should legal caps limit the pay ratio between a company’s CEO and its average worker, or should executive compensation be left to the market?'
    },
    {
      id: 'M082', num: 82, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Es mejor aumentar impuestos a las herencias millonarias para promover la igualdad de oportunidades o proteger la transmisión patrimonial familiar sin sobrecargas?',
      en: 'Is it better to raise taxes on multimillion-dollar inheritances to promote equal opportunity, or protect intergenerational family wealth without extra taxation?'
    },
    {
      id: 'M083', num: 83, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían los gobiernos rescatar con fondos públicos a bancos y aerolíneas estratégicas en crisis o dejar que asuman su quiebra para evitar el riesgo moral?',
      en: 'Should governments bail out strategic banks and airlines with public funds during crises, or let them fail to prevent moral hazard?'
    },
    {
      id: 'M084', num: 84, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Debería ser obligatorio que las empresas publiquen de forma transparente los rangos salariales de todos sus cargos o proteger la confidencialidad salarial?',
      en: 'Should companies be legally required to publish transparent salary ranges for all roles, or permitted to maintain salary confidentiality?'
    },
    {
      id: 'M085', num: 85, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Es más eficaz estimular el crecimiento económico mediante reducción de impuestos a empresas o mediante aumento de inversión pública en obras y servicios?',
      en: 'Is it more effective to stimulate economic growth through corporate tax cuts, or through increased public investment in infrastructure and services?'
    },
    {
      id: 'M086', num: 86, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían las empresas cotizadas responder legalmente ante empleados y comunidades además de sus accionistas o enfocarse primordialmente en maximizar valor económico?',
      en: 'Should publicly traded corporations be legally accountable to employees and communities alongside shareholders, or focus primarily on maximizing economic value?'
    },
    {
      id: 'M087', num: 87, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían aplicarse impuestos altos a alimentos ultraprocesados y bebidas azucaradas para reducir costos de salud o priorizar el etiquetado educativo sin gravámenes?',
      en: 'Should steep taxes be levied on ultra-processed foods and sugary drinks to cut healthcare costs, or should educational labeling be favored without extra taxes?'
    },
    {
      id: 'M088', num: 88, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían las patentes farmacéuticas reducirse drásticamente para abaratar medicamentos o mantenerse por décadas para financiar la investigación de alto riesgo?',
      en: 'Should pharmaceutical patent terms be sharply shortened to lower drug prices, or preserved for decades to fund high-risk medical research?'
    },
    {
      id: 'M089', num: 89, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Debería ser gratuito el transporte público urbano financiado mediante impuestos locales o mantenerse tarifado con subsidios focalizados para garantizar su calidad?',
      en: 'Should urban public transit be fare-free and funded through local taxes, or remain fare-based with targeted subsidies to maintain service quality?'
    },
    {
      id: 'M090', num: 90, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Conviene desdolarizar gradualmente el comercio internacional hacia una canasta multipolar de monedas o mantener el dólar estadounidense como ancla de estabilidad?',
      en: 'Should international trade gradually diversify away from the US dollar toward a multipolar currency basket, or retain the dollar as an anchor of stability?'
    },
    {
      id: 'M091', num: 91, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían regularse con límites estrictos las plataformas de alquiler turístico temporal (tipo Airbnb) en centros históricos o permitirse libremente para impulsar el turismo?',
      en: 'Should short-term tourist rental platforms (such as Airbnb) face strict caps in historic city centers, or operate freely to boost tourism income?'
    },
    {
      id: 'M092', num: 92, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Debería la edad de jubilación aumentar automáticamente conforme sube la esperanza de vida o mantenerse fija financiando las pensiones por otras vías?',
      en: 'Should the retirement age automatically rise alongside life expectancy, or remain fixed while funding pensions through alternative revenues?'
    },
    {
      id: 'M093', num: 93, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Deberían las empresas multinacionales estar obligadas a garantizar estándares laborales idénticos en toda su cadena global de suministro o regirse por la ley de cada país?',
      en: 'Should multinational corporations be required to enforce uniform labor standards across their entire global supply chain, or abide by each host country’s laws?'
    },
    {
      id: 'M094', num: 94, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Es mejor fomentar la propiedad de vivienda privada mediante créditos subsidiados o ampliar un parque robusto de vivienda pública en arriendo asequible?',
      en: 'Is it better to promote private homeownership through subsidized mortgages, or build a robust stock of affordable public rental housing?'
    },
    {
      id: 'M095', num: 95, scope: 'Mundial', category: 'Economía y Trabajo',
      es: '¿Debería legalizarse el derecho a la desconexión laboral absoluta fuera del horario de trabajo o permitir acuerdos flexibles según las metas de cada sector?',
      en: 'Should an absolute legal right to disconnect from work outside business hours be enforced, or should flexible goal-based arrangements be allowed by sector?'
    },

    // =========================================================================
    // 096 – 110: EDUCACIÓN Y JUVENTUD (MUNDIAL · 15)
    // =========================================================================
    {
      id: 'M096', num: 96, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Deberían eliminarse las tareas escolares para la casa en educación básica y media o mantenerse como hábito esencial de autonomía académica?',
      en: 'Should homework be eliminated in primary and secondary education, or maintained as an essential habit of academic autonomy?'
    },
    {
      id: 'M097', num: 97, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Debería ser obligatoria la educación financiera y de programación desde la escuela primaria o priorizarse las bases clásicas de lectura, matemáticas y ciencias?',
      en: 'Should financial literacy and coding be mandatory starting in primary school, or should schools prioritize foundational reading, mathematics, and sciences?'
    },
    {
      id: 'M098', num: 98, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Es más formativo que los colegios exijan uniforme escolar para fomentar igualdad y pertenencia o permitir vestimenta libre para impulsar la expresión individual?',
      en: 'Is requiring school uniforms more formative for equality and belonging, or does free dress better foster individual expression?'
    },
    {
      id: 'M099', num: 99, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Debería ser universalmente gratuita la educación superior pública para todos sin importar ingresos o cobrar matrículas progresivas según la capacidad económica familiar?',
      en: 'Should public higher education be universally free regardless of income, or charge progressive tuition based on family financial capacity?'
    },
    {
      id: 'M100', num: 100, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Deberían las universidades dar igual peso a las artes y humanidades que a las carreras STEM o priorizar recursos hacia ciencia e ingeniería por su demanda laboral?',
      en: 'Should universities allocate equal weight to arts and humanities as to STEM fields, or prioritize science and engineering resources due to labor market demand?'
    },
    {
      id: 'M101', num: 101, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Deberían reemplazarse las calificaciones numéricas tradicionales por evaluaciones cualitativas de competencias o mantenerse las notas para garantizar objetividad y mérito?',
      en: 'Should traditional numerical grades be replaced by qualitative competency assessments, or retained to ensure objectivity and merit?'
    },
    {
      id: 'M102', num: 102, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Debería retrasarse el inicio de la jornada escolar secundaria hasta las 8:30 AM para proteger el sueño adolescente o mantener horarios tempranos alineados con la jornada laboral?',
      en: 'Should secondary school start times be delayed until 8:30 AM to protect adolescent sleep, or kept early to align with working schedules?'
    },
    {
      id: 'M103', num: 103, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Es preferible fomentar la educación técnica y vocacional de corta duración frente a los títulos universitarios tradicionales de cuatro o cinco años?',
      en: 'Is it preferable to prioritize short-cycle technical and vocational training over traditional four- or five-year university degrees?'
    },
    {
      id: 'M104', num: 104, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Debería permitirse ampliamente la educación en casa (“homeschooling”) como derecho familiar o restringirse para asegurar socialización y estándares curriculares comunes?',
      en: 'Should homeschooling be broadly permitted as a family right, or restricted to guarantee socialization and common curricular standards?'
    },
    {
      id: 'M105', num: 105, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Debería prohibirse la clasificación pública de colegios mediante rankings nacionales para evitar estigmatización o publicarse para incentivar transparencia y mejora continua?',
      en: 'Should public national school rankings be banned to avoid stigmatization, or published to encourage transparency and continuous improvement?'
    },
    {
      id: 'M106', num: 106, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Debería ser obligatorio que todos los estudiantes aprendan un segundo idioma con certificación internacional al graduarse o permitir enfoques opcionales según vocación?',
      en: 'Should every student be required to achieve certified proficiency in a second language upon graduation, or should language mastery remain optional by track?'
    },
    {
      id: 'M107', num: 107, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Deberían las universidades adoptar políticas de acción afirmativa basadas en origen socioeconómico y territorial o regirse exclusivamente por puntaje académico?',
      en: 'Should universities adopt affirmative action based on socioeconomic and regional background, or rely exclusively on academic test scores?'
    },
    {
      id: 'M108', num: 108, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Es más provechoso tomar un año sabático estructurado antes de la universidad para ganar madurez o ingresar inmediatamente al terminar la secundaria?',
      en: 'Is it more beneficial to take a structured gap year before university to gain maturity, or enroll immediately after high school?'
    },
    {
      id: 'M109', num: 109, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Deberían pagarse salarios diferenciados a los docentes según el progreso medible de sus estudiantes o mantener escalafones fijos por formación y antigüedad?',
      en: 'Should teachers receive merit pay tied to measurable student progress, or maintain fixed salary scales based on credentials and seniority?'
    },
    {
      id: 'M110', num: 110, scope: 'Mundial', category: 'Educación y Juventud',
      es: '¿Deberían los libros de texto impresos reemplazarse por completo por plataformas digitales interactivas en los colegios o conservarse el papel por sus beneficios cognitivos?',
      en: 'Should printed textbooks be fully replaced by interactive digital platforms in schools, or preserved on paper for their cognitive benefits?'
    },

    // =========================================================================
    // 111 – 125: MEDIO AMBIENTE, CLIMA Y ENERGÍA (MUNDIAL · 15)
    // =========================================================================
    {
      id: 'M111', num: 111, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían prohibirse los vuelos comerciales de corta distancia cuando exista una alternativa ferroviaria rápida, o dejarse a elección del pasajero mediante tarifas climáticas?',
      en: 'Should short-haul commercial flights be banned where fast rail alternatives exist, or left to passenger choice through climate surcharges?'
    },
    {
      id: 'M112', num: 112, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Debería otorgarse personalidad jurídica y derechos legales propios a ríos, bosques y ecosistemas, o protegerlos exclusivamente mediante leyes administrativas tradicionales?',
      en: 'Should rivers, forests, and ecosystems be granted legal personhood and rights of their own, or protected solely through traditional administrative laws?'
    },
    {
      id: 'M113', num: 113, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían investigarse y probarse tecnologías de geoingeniería solar frente a emergencias climáticas extremas o prohibirse por sus riesgos globales impredecibles?',
      en: 'Should solar geoengineering technologies be researched and tested against extreme climate emergencies, or banned due to unpredictable global risks?'
    },
    {
      id: 'M114', num: 114, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían prohibirse los vehículos nuevos de combustión interna antes de 2035 o permitir una transición gradual guiada por la infraestructura eléctrica de cada región?',
      en: 'Should new internal-combustion vehicles be banned before 2035, or allowed a gradual transition paced by each region’s electric grid readiness?'
    },
    {
      id: 'M115', num: 115, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían los gobiernos imponer impuestos ecológicos significativos al consumo de carne roja o incentivar voluntariamente proteínas alternativas sin gravar alimentos básicos?',
      en: 'Should governments impose significant environmental taxes on red meat consumption, or promote alternative proteins voluntarily without taxing staple foods?'
    },
    {
      id: 'M116', num: 116, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Son los mercados internacionales de bonos de carbono una herramienta eficaz para financiar conservación o una licencia que retrasa la reducción real de emisiones?',
      en: 'Are international carbon offset markets an effective tool to finance conservation, or a loophole that delays genuine emissions reductions?'
    },
    {
      id: 'M117', num: 117, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Debería permitirse la minería regulada en el fondo marino para obtener minerales clave de la transición energética o decretarse una moratoria internacional total?',
      en: 'Should regulated deep-sea mining be allowed to secure minerals vital for the energy transition, or halted under a full international moratorium?'
    },
    {
      id: 'M118', num: 118, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían prohibirse legalmente todos los plásticos de un solo uso de forma inmediata o enfocarse en infraestructura de reciclaje químico y economía circular?',
      en: 'Should all single-use plastics be immediately banned by law, or should policy focus on chemical recycling infrastructure and circular economy models?'
    },
    {
      id: 'M119', num: 119, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Debería priorizarse la expansión de cultivos transgénicos resistentes a sequías para garantizar seguridad alimentaria o favorecer la agricultura agroecológica tradicional?',
      en: 'Should drought-resistant genetically modified crops be expanded to secure food supply, or should traditional agroecological farming be favored?'
    },
    {
      id: 'M120', num: 120, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían las grandes capitales prohibir la circulación de automóviles privados en sus centros urbanos o cobrar peajes de congestión dinámicos?',
      en: 'Should major capitals ban private cars from city centers altogether, or implement dynamic congestion pricing?'
    },
    {
      id: 'M121', num: 121, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían las potencias industrializadas pagar compensaciones climáticas obligatorias a los países en desarrollo o canalizar apoyo únicamente mediante transferencia tecnológica voluntaria?',
      en: 'Should industrialized powers pay mandatory climate reparations to developing nations, or channel support solely through voluntary technology transfer?'
    },
    {
      id: 'M122', num: 122, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Debería restringirse la industria de la moda rápida (“fast fashion”) con impuestos por prenda y límites de producción o confiarse en el consumo responsable del mercado?',
      en: 'Should the fast-fashion industry be curbed with per-garment taxes and production limits, or left to responsible consumer choice?'
    },
    {
      id: 'M123', num: 123, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían cerrarse progresivamente todos los zoológicos tradicionales en favor de reservas naturales o mantenerse los zoológicos acreditados por su labor educativa y de conservación?',
      en: 'Should traditional zoos be phased out in favor of wildlife reserves, or should accredited zoos be preserved for their educational and conservation work?'
    },
    {
      id: 'M124', num: 124, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Deberían las empresas energéticas estar obligadas por ley a invertir un porcentaje fijo de sus utilidades en energías limpias o decidir libremente su asignación de capital?',
      en: 'Should energy companies be legally required to reinvest a fixed share of profits in clean energy, or remain free to allocate their own capital?'
    },
    {
      id: 'M125', num: 125, scope: 'Mundial', category: 'Ambiente y Energía',
      es: '¿Debería priorizarse el desarrollo de carne cultivada en laboratorio para reducir la huella ganadera o proteger la ganadería regenerativa y los mercados rurales?',
      en: 'Should lab-grown meat be prioritized to shrink livestock emissions, or should regenerative ranching and rural agricultural markets be protected?'
    },

    // =========================================================================
    // 126 – 136: CIENCIA, SALUD Y BIOÉTICA (MUNDIAL · 11)
    // =========================================================================
    {
      id: 'M126', num: 126, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Debería ser obligatoria la donación presunta de órganos (salvo rechazo expreso en vida) o mantenerse el consentimiento explícito previo del donante?',
      en: 'Should presumed opt-out organ donation be the legal default, or should explicit prior opt-in consent remain required?'
    },
    {
      id: 'M127', num: 127, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Debería prohibirse la experimentación biomédica en animales en favor de modelos computacionales y organoides o permitirse cuando no exista sustituto científico equivalente?',
      en: 'Should biomedical animal testing be banned in favor of computational models and organoids, or permitted where no equivalent scientific substitute exists?'
    },
    {
      id: 'M128', num: 128, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Debería la investigación científica orientada a extender drásticamente la longevidad humana recibir fondos públicos o priorizarse únicamente la calidad de vida en edades actuales?',
      en: 'Should scientific research aimed at dramatically extending human lifespan receive public funding, or should funding focus strictly on improving quality of life within current lifespans?'
    },
    {
      id: 'M129', num: 129, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Deberían las vacunas esenciales contra pandemias ser obligatorias por ley o promoverse únicamente mediante campañas de persuasión e incentivos sanitarios?',
      en: 'Should essential pandemic vaccines be mandated by law, or promoted solely through public persuasion and health incentives?'
    },
    {
      id: 'M130', num: 130, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Deberían las empresas privadas liderar la colonización lunar y marciana por su agilidad tecnológica o debe el espacio profundo permanecer bajo gestión pública internacional?',
      en: 'Should private companies lead lunar and Martian settlement for their technological agility, or must deep space remain under public international governance?'
    },
    {
      id: 'M131', num: 131, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Debería permitirse la clonación terapéutica y de especies extintas (“desextinción”) o prohibirse por el riesgo de alterar ecosistemas actuales y desviar fondos de conservación?',
      en: 'Should cloning for de-extinction of lost species be pursued, or prohibited for risking ecosystem disruption and diverting conservation funding?'
    },
    {
      id: 'M132', num: 132, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Deberían publicarse de acceso abierto y gratuito todos los artículos científicos financiados con dinero público o mantenerse las revistas científicas por suscripción y revisión editorial?',
      en: 'Should all publicly funded scientific papers be published open-access for free, or should subscription-based peer-reviewed journals be maintained?'
    },
    {
      id: 'M133', num: 133, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Deberían los seguros de salud poder ajustar sus primas según hábitos de vida verificables mediante dispositivos vestibles o mantener tarifas solidarias sin vigilancia biométrica?',
      en: 'Should health insurers be allowed to adjust premiums based on wearable-tracked lifestyle habits, or uphold community-rated pricing without biometric monitoring?'
    },
    {
      id: 'M134', num: 134, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Debería integrarse formalmente la atención psicológica preventiva como consulta anual obligatoria en sistemas públicos de salud o mantenerse bajo demanda voluntaria?',
      en: 'Should preventive mental health checkups be integrated as a mandatory annual visit in public health systems, or remain strictly voluntary on demand?'
    },
    {
      id: 'M135', num: 135, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Deberían los gobiernos restringir el acceso a pruebas genéticas comerciales directas al consumidor para proteger la privacidad médica o permitirlas libremente?',
      en: 'Should governments restrict direct-to-consumer commercial genetic tests to protect medical privacy, or allow them freely?'
    },
    {
      id: 'M136', num: 136, scope: 'Mundial', category: 'Ciencia y Bioética',
      es: '¿Debería invertirse prioritariamente en medicina preventiva comunitaria frente a hospitales de altísima tecnología para tratamientos avanzados?',
      en: 'Should public health budgets prioritize community preventive medicine over high-technology hospitals for advanced treatments?'
    },

    // =========================================================================
    // 137 – 149: GEOPOLÍTICA, DERECHOS Y CULTURA / DEPORTE (MUNDIAL · 13)
    // =========================================================================
    {
      id: 'M137', num: 137, scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Son las sanciones económicas internacionales un instrumento legítimo para defender derechos humanos o una medida contraproducente que perjudica principalmente a la población civil?',
      en: 'Are international economic sanctions a legitimate tool to defend human rights, or a counterproductive measure that primarily harms civilian populations?'
    },
    {
      id: 'M138', num: 138, scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Debería otorgarse a la Corte Penal Internacional jurisdicción universal obligatoria sobre todos los Estados o mantenerse su competencia basada en tratados ratificados?',
      en: 'Should the International Criminal Court be granted mandatory universal jurisdiction over all states, or retain treaty-based consent?'
    },
    {
      id: 'M139', num: 139, scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Debería la ayuda internacional al desarrollo condicionarse estrictamente a metas de democracia y derechos humanos o entregarse sin condiciones políticas para aliviar la pobreza?',
      en: 'Should international development aid be strictly tied to democracy and human rights benchmarks, or delivered unconditionally to alleviate poverty?'
    },
    {
      id: 'M140', num: 140, scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Debería la comunidad internacional reconocer formalmente la figura de “refugiado climático” con derecho a asilo o atender las migraciones ambientales mediante acuerdos regionales?',
      en: 'Should the international community formally recognize "climate refugees" with asylum rights, or address environmental displacement through regional agreements?'
    },
    {
      id: 'M141', num: 141, scope: 'Mundial', category: 'Geopolítica y Derechos',
      es: '¿Favorecen las alianzas comerciales regionales el desarrollo equilibrado del mundo o debilitan el sistema multilateral abierto de la Organización Mundial del Comercio?',
      en: 'Do regional trade blocs foster balanced global development, or weaken the open multilateral framework of the World Trade Organization?'
    },
    {
      id: 'M142', num: 142, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían boicotearse los eventos deportivos mundiales (Juegos Olímpicos y Mundiales) en países con cuestionamientos de derechos humanos o mantener el deporte al margen de la política?',
      en: 'Should global sporting events such as the Olympics and World Cup be boycotted in host nations with human rights concerns, or should sports stay separate from politics?'
    },
    {
      id: 'M143', num: 143, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían establecerse topes salariales estrictos en las principales ligas de fútbol mundial para equilibrar la competencia o mantener el mercado abierto de fichajes?',
      en: 'Should strict salary caps be enforced across major global football leagues to boost competitive balance, or should the open transfer market be maintained?'
    },
    {
      id: 'M144', num: 144, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían incluirse los deportes electrónicos (“e-sports”) como disciplina oficial de los Juegos Olímpicos o reservarse los Juegos únicamente para deportes físicos tradicionales?',
      en: 'Should esports be included as an official Olympic discipline, or should the Olympic Games remain reserved strictly for traditional physical sports?'
    },
    {
      id: 'M145', num: 145, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían los gobiernos exigir cuotas obligatorias de cine y música nacional en plataformas de streaming o dejar que el público elija libremente en el catálogo global?',
      en: 'Should governments require mandatory quotas of domestic film and music on streaming platforms, or allow audiences to choose freely from global catalogs?'
    },
    {
      id: 'M146', num: 146, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían retirarse de espacios públicos los monumentos a figuras históricas hoy controvertidas o conservarse con placas contextuales como lección histórica?',
      en: 'Should public monuments to controversial historical figures be removed, or preserved with contextual plaques as historical lessons?'
    },
    {
      id: 'M147', num: 147, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Debería ser obligatorio que los “influencers” digitales certifiquen sus afirmaciones en temas de salud y finanzas o basta con advertencias generales de contenido patrocinado?',
      en: 'Should digital influencers be legally required to substantiate health and financial claims, or are general sponsored-content disclosures enough?'
    },
    {
      id: 'M148', num: 148, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Debería la “cultura de la cancelación” en redes considerarse una forma legítima de rendición de cuentas social o una amenaza desproporcionada al debate abierto?',
      en: 'Should online "cancel culture" be viewed as a legitimate form of social accountability, or as a disproportionate threat to open debate?'
    },
    {
      id: 'M149', num: 149, scope: 'Mundial', category: 'Cultura y Deporte',
      es: '¿Deberían limitarse los ingresos de turistas internacionales en destinos patrimoniales saturados mediante cupos estrictos o gestionarse mediante tarifas diferenciadas?',
      en: 'Should international tourist numbers at overcrowded heritage sites be capped by strict quotas, or managed through tiered pricing?'
    },

    // =========================================================================
    // 150 – 200: COLOMBIA NACIONAL (51 TEMAS NUEVOS + 9 ARRIBA = 60 = 30%!)
    // =========================================================================
    {
      id: 'M150', num: 150, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia impulsar una red ferroviaria nacional de carga y pasajeros como eje principal del transporte o priorizar la modernización de autopistas y transporte fluvial?',
      en: 'Should Colombia prioritize building a national freight and passenger rail network as its transport backbone, or modernize highways and river corridors?'
    },
    {
      id: 'M151', num: 151, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia reducir el tamaño del Congreso (menos curules y salarios menores) para ganar eficiencia o mantener la representación actual para proteger a las regiones minoritarias?',
      en: 'Should Colombia shrink the size of Congress for efficiency, or preserve current seat allocation to protect representation of smaller regions?'
    },
    {
      id: 'M152', num: 152, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es más conveniente para Colombia adoptar un sistema federal con mayor poder legislativo departamental o conservar el modelo de república unitaria descentralizada?',
      en: 'Would Colombia benefit more from adopting a federal system with stronger departmental legislative powers, or maintaining its decentralized unitary republic?'
    },
    {
      id: 'M153', num: 153, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia permitir proyectos de fracking piloto con regulación ambiental estricta para asegurar autosuficiencia de gas o prohibir definitivamente esa técnica?',
      en: 'Should Colombia allow strictly regulated fracking pilots to ensure gas self-sufficiency, or permanently prohibit the technique?'
    },
    {
      id: 'M154', num: 154, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería implementarse en Colombia el salario mínimo diferenciado por regiones según el costo de vida y la productividad, o mantenerse un salario mínimo nacional único?',
      en: 'Should Colombia introduce regionally differentiated minimum wages reflecting local living costs and productivity, or keep a single national minimum wage?'
    },
    {
      id: 'M155', num: 155, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia eliminar el servicio militar obligatorio en favor de fuerzas armadas 100 % profesionales o mantenerlo como deber constitucional con opción social?',
      en: 'Should Colombia abolish compulsory military service in favor of an all-professional armed force, or keep it as a constitutional duty with a social-service track?'
    },
    {
      id: 'M156', num: 156, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es mejor para las ciudades colombianas expandir sistemas de metro pesado y tren de cercanías o optimizar redes BRT (como TransMilenio y Transmetro) con flota eléctrica?',
      en: 'Is it better for Colombian cities to prioritize heavy rail metros and commuter trains, or optimize electric BRT systems like TransMilenio and Transmetro?'
    },
    {
      id: 'M157', num: 157, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia priorizar la sustitución voluntaria y productiva de cultivos ilícitos o combinarla con erradicación forzada para acelerar el control territorial?',
      en: 'Should Colombia rely primarily on voluntary crop substitution programs, or combine them with forced eradication to accelerate territorial control?'
    },
    {
      id: 'M158', num: 158, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia reabrir la posibilidad de reelección presidencial inmediata para dar continuidad a proyectos o mantener la prohibición actual para proteger los contrapesos?',
      en: 'Should Colombia reinstate immediate presidential re-election for policy continuity, or uphold the current ban to protect checks and balances?'
    },
    {
      id: 'M159', num: 159, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia reformar el sistema de estratificación socioeconómica (estratos 1 al 6) hacia subsidios directos por ingreso real (Sisbén) o conservar el esquema por vivienda?',
      en: 'Should Colombia replace the 1-to-6 residential socioeconomic stratification system with direct income-based subsidies (Sisbén), or preserve the housing-based model?'
    },
    {
      id: 'M160', num: 160, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia permitir el porte legal regulado de armas para defensa personal ciudadana o mantener la restricción estricta de porte con monopolio estatal?',
      en: 'Should Colombia expand regulated civilian permits to carry firearms for self-defense, or maintain strict carry restrictions under state monopoly?'
    },
    {
      id: 'M161', num: 161, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia regular el mercado del cannabis de uso adulto para generar recaudo fiscal y restar rentas ilegales o mantener la prohibición comercial por salud pública?',
      en: 'Should Colombia regulate an adult-use cannabis market to raise tax revenue and curb illicit profits, or maintain commercial prohibition for public health?'
    },
    {
      id: 'M162', num: 162, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es más efectivo para reducir la informalidad laboral en Colombia disminuir los costos no salariales a las pymes o reforzar la inspección y los beneficios de formalización?',
      en: 'Is it more effective to reduce labor informality in Colombia by lowering non-wage payroll costs for SMEs, or by strengthening enforcement and formalization benefits?'
    },
    {
      id: 'M163', num: 163, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia implementar una jornada escolar única obligatoria en todos los colegios públicos del país o flexibilizar horarios para priorizar infraestructura y bienestar docente?',
      en: 'Should Colombia mandate a full-day school schedule across all public schools nationwide, or keep flexible schedules while prioritizing infrastructure and teacher wellbeing?'
    },
    {
      id: 'M164', num: 164, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia consolidar el turismo masivo internacional en el Caribe y el Eje Cafetero o priorizar un modelo de ecoturismo de bajo volumen y alto valor agregado?',
      en: 'Should Colombia expand large-scale international tourism in the Caribbean and Coffee Axis, or focus on low-volume, high-value ecotourism?'
    },
    {
      id: 'M165', num: 165, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería ser obligatorio el voto en Colombia para combatir el abstencionismo y la compra de votos o mantenerse voluntario como expresión de libertad cívica?',
      en: 'Should voting be made compulsory in Colombia to counter abstention and vote buying, or remain voluntary as a matter of civic freedom?'
    },
    {
      id: 'M166', num: 166, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia construir grandes centrales hidroeléctricas adicionales para garantizar energía firme o apostar exclusivamente por parques solares, eólicos y almacenamiento?',
      en: 'Should Colombia build additional large hydroelectric dams to guarantee firm power, or invest exclusively in solar, wind, and battery storage?'
    },
    {
      id: 'M167', num: 167, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia imponer peajes urbanos y restricciones permanentes de pico y placa para reducir la congestión o invertir prioritariamente en vías rápidas y parqueaderos periféricos?',
      en: 'Should Colombian cities rely on urban tolls and permanent license-plate restrictions (pico y placa) to ease traffic, or prioritize expressways and park-and-ride hubs?'
    },
    {
      id: 'M168', num: 168, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia priorizar la renegociación de tratados de libre comercio para proteger al agro nacional o profundizar la apertura comercial para abaratar insumos y ampliar exportaciones?',
      en: 'Should Colombia renegotiate free trade agreements to shield domestic agriculture, or deepen trade openness to lower input costs and expand exports?'
    },
    {
      id: 'M169', num: 169, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es más conveniente que la Policía Nacional en Colombia pase al Ministerio de Defensa civil o del Interior o permanezca adscrita al Ministerio de Defensa?',
      en: 'Should Colombia’s National Police be transferred to a civilian Interior or Citizen Security ministry, or remain under the Ministry of Defense?'
    },
    {
      id: 'M170', num: 170, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia autorizar la minería de oro y cobre a gran escala con licencias ambientales estrictas para financiar regiones o prohibir la megaminería en zonas de alta biodiversidad?',
      en: 'Should Colombia authorize large-scale gold and copper mining under strict environmental licenses to fund regions, or ban mega-mining in high-biodiversity zones?'
    },
    {
      id: 'M171', num: 171, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería implementarse una reforma tributaria en Colombia enfocada en ampliar la base de declarantes de renta o en aumentar tasas a grandes capitales y patrimonios?',
      en: 'Should Colombian tax reform focus on broadening the income-tax base, or raising rates on large corporate profits and top personal wealth?'
    },
    {
      id: 'M172', num: 172, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia permitir que las plataformas digitales de movilidad (como Uber, Didi e InDrive) operen en igualdad regulatoria con los taxis o establecer un cupo único y tarifas reguladas?',
      en: 'Should Colombia allow ride-hailing apps to operate on equal regulatory terms with taxis, or impose unified fleet caps and regulated fares?'
    },
    {
      id: 'M173', num: 173, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es mejor impulsar la industrialización de Colombia mediante sustitución selectiva de importaciones o mediante integración en cadenas globales de servicios digitales y software?',
      en: 'Is it better to drive Colombia’s economic growth through selective import-substitution industrialization, or through integration into global digital services and software chains?'
    },
    {
      id: 'M174', num: 174, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia reducir a 16 años la imputabilidad penal plena en delitos graves cometidos por menores o fortalecer el sistema diferencial socioeducativo vigente?',
      en: 'Should Colombia lower full criminal liability to age 16 for severe offenses by minors, or strengthen the current specialized juvenile socio-educational system?'
    },
    {
      id: 'M175', num: 175, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia fortalecer la producción agrícola en la Orinoquía a gran escala empresarial o priorizar la redistribución de tierras para agricultura familiar campesina?',
      en: 'Should Colombia prioritize large-scale commercial agribusiness in the Orinoquía plains, or focus on land redistribution for smallholder family farming?'
    },
    {
      id: 'M176', num: 176, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería ser obligatoria la enseñanza del bilingüismo (español–inglés) en todos los grados de colegios públicos de Colombia o priorizar primero el dominio de lectura crítica y matemáticas?',
      en: 'Should Spanish–English bilingual instruction be mandatory across all public school grades in Colombia, or should mastery of critical reading and math come first?'
    },
    {
      id: 'M177', num: 177, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia crear una aerolínea estatal para garantizar conectividad hacia regiones apartadas (Amazonas, Chocó, San Andrés) o subsidiar rutas a aerolíneas privadas?',
      en: 'Should Colombia expand a state-run airline to guarantee connectivity to remote regions (Amazonas, Chocó, San Andrés), or subsidize routes operated by private carriers?'
    },
    {
      id: 'M178', num: 178, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es más eficaz proteger la Amazonía colombiana mediante pagos directos por servicios ambientales a comunidades locales o mediante creación de parques nacionales de conservación estricta?',
      en: 'Is it more effective to protect the Colombian Amazon through direct payments for environmental services to local communities, or through strictly protected national parks?'
    },
    {
      id: 'M179', num: 179, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Deberían elegirse las listas al Congreso en Colombia de forma 100 % cerrada y paritaria para fortalecer los partidos o mantener el voto preferente para elegir directamente al candidato?',
      en: 'Should Colombia adopt 100% closed gender-parity party lists for Congress to strengthen parties, or retain preferential voting so citizens choose individual candidates?'
    },
    {
      id: 'M180', num: 180, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia priorizar la recuperación de la navegabilidad del río Magdalena como corredor logístico clave o destinar esos recursos a corredores férreos y vías secundarias?',
      en: 'Should Colombia prioritize restoring Magdalena River navigability as a key logistics corridor, or invest those funds in rail lines and rural secondary roads?'
    },
    {
      id: 'M181', num: 181, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería prohibirse la publicidad de apuestas deportivas en medios y equipos de fútbol profesional en Colombia o permitirse regulada como fuente vital de financiamiento deportivo?',
      en: 'Should sports betting advertising be banned from Colombian media and football clubs, or permitted under regulation as vital sports funding?'
    },
    {
      id: 'M182', num: 182, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia mantener el esquema de concesiones público-privadas (APP) con peajes para construir carreteras o financiar las vías exclusivamente con presupuesto público?',
      en: 'Should Colombia maintain public-private partnership (PPP) toll concessions to build highways, or finance road infrastructure strictly from the public budget?'
    },
    {
      id: 'M183', num: 183, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería unificarse el calendario escolar en Colombia (eliminar la diferencia entre calendario A y calendario B) o mantenerse ambos calendarios para atender la movilidad internacional?',
      en: 'Should Colombia unify its school calendar by ending the Calendar A vs. Calendar B split, or keep both calendars to support international academic mobility?'
    },
    {
      id: 'M184', num: 184, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia implementar el modelo de concesión de colegios públicos a operadores privados de alta calidad o fortalecer exclusivamente la administración estatal directa?',
      en: 'Should Colombia expand concession partnerships with high-performing private operators for public schools, or strengthen direct state school management exclusively?'
    },
    {
      id: 'M185', num: 185, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es más beneficioso para el Caribe colombiano priorizar el desarrollo portuario e industrial o enfocarse en economía creativa, energías renovables y turismo sostenible?',
      en: 'Is it more beneficial for Colombia’s Caribbean region to prioritize port and heavy industrial expansion, or focus on creative industries, renewables, and sustainable tourism?'
    },
    {
      id: 'M186', num: 186, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia crear un tribunal especializado en delitos de corrupción con procesos acelerados o fortalecer la Fiscalía y la justicia ordinaria ya existentes?',
      en: 'Should Colombia establish a specialized fast-track anti-corruption court, or strengthen the existing Prosecutor’s Office and ordinary judiciary?'
    },
    {
      id: 'M187', num: 187, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia exigir servicio rural obligatorio remunerado de un año a todos los egresados de universidades públicas o mantenerlo solo para profesiones de la salud?',
      en: 'Should Colombia require a paid one-year rural service period for all public university graduates, or keep it limited to healthcare professions?'
    },
    {
      id: 'M188', num: 188, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia reducir el impuesto del 4×1000 eliminándolo por completo para incentivar la bancarización o mantenerlo como fuente estable de recaudo fiscal?',
      en: 'Should Colombia completely abolish the 4x1000 financial transactions tax to boost banking inclusion, or keep it as a reliable source of public revenue?'
    },
    {
      id: 'M189', num: 189, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia impulsar la exportación de energía eléctrica renovable producida en La Guajira hacia Centroamérica y el Caribe o destinarla primero a reducir tarifas internas?',
      en: 'Should Colombia pursue exports of La Guajira renewable electricity to Central America and the Caribbean, or dedicate it first to lowering domestic utility rates?'
    },
    {
      id: 'M190', num: 190, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es mejor para Colombia centralizar las compras públicas de medicamentos desde el Estado para negociar precios o permitir compras competitivas descentralizadas por hospitales y EPS?',
      en: 'Is it better for Colombia to centralize public pharmaceutical procurement to negotiate prices, or allow decentralized competitive purchasing by hospitals and insurers?'
    },
    {
      id: 'M191', num: 191, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia proteger mediante aranceles a sus industrias textil y de calzado frente a importaciones asiáticas o priorizar precios bajos para el consumidor colombiano?',
      en: 'Should Colombia shield its domestic textile and footwear industries with tariffs against Asian imports, or prioritize lower prices for Colombian consumers?'
    },
    {
      id: 'M192', num: 192, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia ampliar la inversión estatal en el deporte de alto rendimiento para ganar medallas internacionales o destinar esos recursos al deporte escolar y barrial masivo?',
      en: 'Should Colombia expand state funding for elite high-performance sports to win international medals, or redirect those funds toward mass school and neighborhood sports?'
    },
    {
      id: 'M193', num: 193, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería el sistema de regalías en Colombia concentrarse en grandes proyectos estratégicos regionales o repartirse directamente entre todos los municipios para obras locales?',
      en: 'Should Colombia’s royalty fund focus on large strategic regional projects, or be distributed directly across all municipalities for local works?'
    },
    {
      id: 'M194', num: 194, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia promover la llegada masiva de nómadas digitales extranjeros con visas especiales para dinamizar la economía o regularla para evitar el encarecimiento de la vivienda?',
      en: 'Should Colombia encourage foreign digital nomads with special visas to boost local spending, or tighten regulations to curb housing price inflation?'
    },
    {
      id: 'M195', num: 195, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia mantener la independencia absoluta del Banco de la República frente al Ejecutivo o coordinar sus tasas de interés directamente con el plan de desarrollo del Gobierno?',
      en: 'Should Colombia preserve the strict independence of Banco de la República from the Executive branch, or coordinate interest rates directly with the Government’s development plan?'
    },
    {
      id: 'M196', num: 196, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es preferible que Colombia fortalezca la educación rural mediante internados regionales de excelencia con transporte y alimentación o mediante conectividad satelital en veredas?',
      en: 'Is it preferable to strengthen rural education in Colombia through regional excellence boarding schools with meals and transport, or through satellite connectivity in remote villages?'
    },
    {
      id: 'M197', num: 197, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia permitir la construcción de proyectos hoteleros ecológicos dentro de zonas amortiguadoras de parques nacionales o prohibir cualquier infraestructura privada cercana?',
      en: 'Should Colombia allow eco-hotel developments in buffer zones around national parks, or ban all private tourism infrastructure nearby?'
    },
    {
      id: 'M198', num: 198, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debería Colombia impulsar una moneda o sistema de pagos instantáneos integrados en América Latina o fortalecer sus acuerdos comerciales directamente con Norteamérica y Europa?',
      en: 'Should Colombia champion an integrated Latin American payment and trade zone, or deepen commercial agreements directly with North America and Europe?'
    },
    {
      id: 'M199', num: 199, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Debe Colombia prohibir el uso de pólvora recreativa a nivel nacional por seguridad y protección animal o permitir espectáculos pirotécnicos certificados bajo control municipal?',
      en: 'Should Colombia enact a nationwide ban on recreational fireworks for human safety and animal welfare, or permit certified municipal pyrotechnic shows?'
    },
    {
      id: 'M200', num: 200, scope: 'Colombia', category: 'Colombia Nacional',
      es: '¿Es más estratégico para el futuro de Colombia posicionarse como potencia agroalimentaria y ambiental o como centro regional de innovación tecnológica y servicios financieros?',
      en: 'Is it more strategic for Colombia’s future to position itself as an agri-food and environmental powerhouse, or as a regional hub for tech innovation and financial services?'
    }
  ];

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!“”"'.:;,\-–—()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isEnglishLang(lang) {
    const s = String(lang || '').trim().toLowerCase();
    return s === 'en' || s.startsWith('eng') || s.startsWith('ingl');
  }

  function isSpanishLang(lang) {
    const s = String(lang || '').trim().toLowerCase();
    return !s || s === 'es' || s.startsWith('esp') || s.startsWith('span');
  }

  function buildTopicLookup(topicsList) {
    const list = Array.isArray(topicsList) && topicsList.length ? topicsList : ELITE_MOTIONS_DB;
    const byId = new Map();
    const bySlot = new Map();
    const byNormEs = new Map();
    const byNormEn = new Map();
    for (const t of list) {
      if (!t) continue;
      if (t.id) byId.set(String(t.id), t);
      if (t.defaultSlot) bySlot.set(String(t.defaultSlot), t);
      if (t.es) byNormEs.set(normalizeText(t.es), t);
      if (t.en) byNormEn.set(normalizeText(t.en), t);
    }
    return { list, byId, bySlot, byNormEs, byNormEn };
  }

  const DEFAULT_LOOKUP = buildTopicLookup(ELITE_MOTIONS_DB);

  function findMatchingTopic(rawMotion, customLookup) {
    const lk = customLookup || DEFAULT_LOOKUP;
    if (!rawMotion || typeof rawMotion !== 'object') return null;
    if (rawMotion.topicId && lk.byId.has(String(rawMotion.topicId))) {
      return lk.byId.get(String(rawMotion.topicId));
    }
    const candidates = [rawMotion.textEs, rawMotion.es, rawMotion.text, rawMotion.textEn, rawMotion.en];
    for (const c of candidates) {
      if (!c) continue;
      const n = normalizeText(c);
      if (!n) continue;
      if (lk.byNormEs.has(n)) return lk.byNormEs.get(n);
      if (lk.byNormEn.has(n)) return lk.byNormEn.get(n);
    }
    return null;
  }

  function resolveBilingualMotion(rawMotion, roomLang, customLookup) {
    if (!rawMotion || typeof rawMotion !== 'object') return null;
    const matched = findMatchingTopic(rawMotion, customLookup);
    const scope = String(rawMotion.scope || matched?.scope || 'Mundial') === 'Colombia' ? 'Colombia' : 'Mundial';
    const topicId = rawMotion.topicId || matched?.id || null;
    const rawEs = (rawMotion.textEs || rawMotion.es || '').trim();
    const rawEn = (rawMotion.textEn || rawMotion.en || '').trim();
    const rawText = (rawMotion.text || '').trim();

    let textEs = rawEs || (matched ? matched.es : '');
    let textEn = rawEn || (matched ? matched.en : '');

    if (!textEs && rawText) {
      // If text looks Spanish or no English matched, keep as ES fallback
      if (!textEn || normalizeText(rawText) !== normalizeText(textEn)) textEs = rawText;
    }
    if (!textEn && rawText && !textEs) {
      textEn = rawText;
    }

    const useEn = isEnglishLang(roomLang);
    const primaryLang = useEn ? 'EN' : 'ES';
    const secondaryLang = useEn ? 'ES' : 'EN';
    const primaryText = useEn ? (textEn || rawText || textEs) : (textEs || rawText || textEn);
    const secondaryText = useEn
      ? (textEs && normalizeText(textEs) !== normalizeText(primaryText) ? textEs : '')
      : (textEn && normalizeText(textEn) !== normalizeText(primaryText) ? textEn : '');

    if (!primaryText) return null;
    return {
      scope,
      topicId,
      category: matched?.category || rawMotion.category || '',
      textEs: textEs || primaryText,
      textEn: textEn || '',
      primaryText,
      secondaryText,
      primaryLang,
      secondaryLang
    };
  }

  global.ELITE_MOTIONS_DB = ELITE_MOTIONS_DB;
  global.ELITE_MOTIONS_HELPER = {
    normalizeText,
    isEnglishLang,
    isSpanishLang,
    buildTopicLookup,
    findMatchingTopic,
    resolveBilingualMotion
  };
})(typeof window !== 'undefined' ? window : globalThis);
