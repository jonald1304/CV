'use strict';
/* PUBLIC STATIC PORTFOLIO — bilingual content authored from CV dated 2026.
   No analytics, cookies, forms, remote API calls or third-party profile data.
   D3 7.9 enhancements: d3-force, d3-drag, d3-zoom, d3-scaleTime,
   d3-axis, d3-scaleBand, d3-transition. Standards-based SVG fallback offline. */
(() => {
  const $ = (selector,root=document) => root.querySelector(selector);
  const $$ = (selector,root=document) => Array.from(root.querySelectorAll(selector));
  const NS='http://www.w3.org/2000/svg';
  const svg=(tag,attrs={},parent)=>{const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v)); if(parent)parent.appendChild(el);return el;};
  const elt=(tag,cls='',text='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const cvUrl='assets/CV_Jonathan_Lopez_2026_Sin_Referencias.pdf';
  const languageFromBrowser=()=>((navigator.languages?.[0]||navigator.language||'es').toLowerCase().startsWith('es')?'es':'en');
  const state={choice:'auto',lang:languageFromBrowser(),theme:'light',role:'ceo',graphSelected:'decisions',chart:'network',timelineFilter:'all',roleSelected:'corp',matrixSelected:null,allCases:false,modalOpen:false,lastFocus:null};
  const STR={
  es:{
    skip:'Saltar al contenido',
    nav:{value:'Valor',visual:'Explorador',career:'Trayectoria',experience:'Experiencia',education:'Formación'},
    hero:{kicker:'ESTRATEGIA / RIESGO / TECNOLOGÍA / DATOS',topline:'VISIÓN EJECUTIVA CON FUNDAMENTO TÉCNICO',title:'La claridad que <em>transforma</em> decisiones.',summary:'Consultoría en gestión de riesgos, auditoría tecnológica, prevención de fraude y proyectos. Conecto la perspectiva de las tres líneas de defensa con tecnología y decisiones basadas en datos.',cta:'Explorar mi propuesta de valor',download:'Consultar CV actualizado',fact1:'LÍNEAS DE DEFENSA',fact2:'MAESTRÍAS',fact3:'INICIO DE TRAYECTORIA DOCUMENTADA',quote:'Entender el riesgo. Interpretar los datos. Fortalecer las decisiones.',scroll:'DESLIZA PARA EXPLORAR'},
    value:{eyebrow:'01 / PROPUESTA DE VALOR',title:'Una perspectiva integral.<br><em>Cuatro conversaciones decisivas.</em>',intro:'El conocimiento genera valor cuando responde a decisiones concretas. Selecciona una perspectiva directiva.',consulting:'CONSULTORÍA',explore:'Ver evidencia profesional',rail1t:'Riesgo con perspectiva',rail1b:'Experiencia desde las tres líneas de defensa.',rail2t:'Tecnología con gobierno',rail2b:'Controles, arquitectura y continuidad.',rail3t:'Datos con criterio',rail3b:'Fraude, analítica y decisiones informadas.'},
    explore:{eyebrow:'02 / EXPLORADOR INTERACTIVO',title:'Una trayectoria.<br><em>Múltiples conexiones.</em>',intro:'Tres lecturas visuales del CV 2026: relaciones entre capacidades, periodos documentados y ámbitos de aplicación. Sin porcentajes de dominio inventados.',tab1:'Red de capacidades',tab2:'Línea de tiempo',tab3:'Matriz de experiencia',disclosure:'Visualizaciones construidas con datos del CV de 2026. Sin porcentajes ni resultados no verificados.'},
    graph:{overline:'SISTEMA DE CAPACIDADES',title:'Relación entre las áreas de experiencia',subtitle:'Selecciona un nodo, arrástralo o explora por dominio.',note:'Las conexiones representan relaciones conceptuales derivadas del CV; no miden nivel de dominio.'},
    chart:{reset:'Restablecer vista'},
    timeline:{overline:'CRONOLOGÍA DOCUMENTADA',title:'Experiencia, en paralelo',subtitle:'Explora roles corporativos, docencia y consultoría. Los periodos se superponen cuando así consta en el CV.',all:'Todo',corp:'Corporativo',acad:'Academia',consult:'Consultoría',note:'Fechas y organizaciones del CV de 2026. La extensión hasta «presente» refleja su declaración en ese documento.',selected:'SELECCIONADO',present:'Presente',hint:'Selecciona una barra para conocer el rol'},
    matrix:{overline:'TRAZABILIDAD DE EXPERIENCIA',title:'Dónde se encuentra cada disciplina',subtitle:'Las celdas marcadas corresponden a actividades expresamente descritas en el CV.',key:'Actividad documentada',note:'Presencia en el CV, no puntuación ni nivel de dominio. Una celda vacía no significa falta de competencia.',choose:'Selecciona una celda marcada para ver la actividad documentada',evidence:'ACTIVIDAD DOCUMENTADA'},
    career:{eyebrow:'03 / TRAYECTORIA',title:'Perspectiva que se construye<br><em>desde diferentes funciones.</em>',intro:'Operación del fraude, modelamiento analítico, auditoría independiente y formación: miradas complementarias para fortalecer el control y la toma de decisiones.'},
    cases:{eyebrow:'04 / EXPERIENCIA APLICADA',title:'Del conocimiento técnico<br><em>al valor de negocio.</em>',intro:'Ámbitos profesionales respaldados por su trayectoria. Sin revelar información confidencial ni atribuir resultados económicos no verificados.',all:'Todo',fraud:'Fraude',risk:'Riesgos y gobierno',data:'Analítica',consult:'Consultoría',more:'EXPLORAR EXPERIENCIA',challenge:'CONTEXTO / DESAFÍO',approach:'ACTIVIDADES DOCUMENTADAS',value:'VALOR PROFESIONAL',note:'Descripción profesional basada en el CV 2026; no constituye una medición de resultados.',empty:'No hay experiencias en este filtro.'},
    edu:{eyebrow:'05 / FORMACIÓN Y CREDENCIALES',title:'La experiencia evoluciona.<br><em>El aprendizaje también.</em>',intro:'Dos maestrías, ingeniería, formación en cloud y aprendizaje continuo en seguridad, datos, fraude y gobierno de TI.',degrees:'Formación académica',cert:'Certificaciones y formación complementaria',certCount:'10 registros documentados',note:'Las menciones a COBIT, CISA, PMP e IPMA describen marcos o conocimientos utilizados; no equivalen por sí solas a una certificación personal.'},
    contact:{eyebrow:'06 / CONVERSEMOS',title:'Las grandes decisiones<br><em>empiezan con una conversación.</em>',body:'Abierto a conversar sobre consultoría, riesgos, tecnología, transformación y analítica en organizaciones financieras y de otros sectores.',email:'Iniciar conversación',cv:'Consultar CV público'},
    footer:{based:'PERFIL PROFESIONAL · ECUADOR',privacy:'Sitio estático · Sin cookies, rastreo ni formularios',top:'VOLVER ARRIBA ↑'},
    labels:{strategic:'Perspectiva estratégica',domain:'Dominio',ability:'Capacidad',related:'Ámbitos relacionados',evidence:'Actividad documentada',now:'Actualidad',years:'Años',academic:'Docencia',corporate:'Corporativo',consulting:'Consultoría',person:'Profesional'},
    audiences:{
      ceo:{title:'Convertir riesgos complejos en decisiones comprensibles.',body:'La experiencia de Jonathan en control interno, proyectos y líneas de defensa aporta un enfoque estructurado para identificar implicaciones operativas, regulatorias y de continuidad antes de decidir.',tags:['Gobernanza','Riesgos estratégicos','Transparencia','Decisiones basadas en datos']},
      cio:{title:'Alinear la tecnología con los resultados del negocio.',body:'Combino auditoría de TI, gestión de proyectos, arquitectura y cloud para evaluar dependencias, controles y condiciones de confiabilidad en iniciativas tecnológicas.',tags:['Gobierno de TI','Cloud y seguridad','Gestión de proyectos','Continuidad operativa']},
      cro:{title:'Comprender cómo aparece el fraude y cómo controlarlo.',body:'He trabajado en la operación de fraude técnico, el modelamiento analítico de fraude y la evaluación independiente de controles, con visibilidad de diferentes líneas de defensa.',tags:['Fraude','Controles','Modelamiento analítico','Resiliencia']},
      consulting:{title:'Traducir conocimiento especializado en asesoría y formación.',body:'La consultoría y capacitación especializada de Jonathan combina evaluación de riesgos, auditoría, seguridad y analítica para proponer enfoques prácticos alineados con los objetivos de las organizaciones.',tags:['Diagnóstico','Consultoría','Capacitación','Mejora de procesos']}
    },
    domains:{risk:'Riesgo y gobierno',data:'Datos y analítica',tech:'Tecnología',strategy:'Proyectos y liderazgo'},
    nodes:{
      decisions:{name:'Decisiones informadas',desc:'Punto de convergencia entre riesgos, tecnología, datos y dirección de proyectos. Es la propuesta integradora de su perfil profesional.'},
      risk:{name:'Riesgo y gobierno',desc:'Visión de las tres líneas de defensa, controles internos, auditoría de TI, prevención del fraude y cumplimiento.'},
      data:{name:'Datos y analítica',desc:'Modelamiento de fraude, aprendizaje automático, visualización de información y generación de análisis útiles para la dirección.'},
      tech:{name:'Tecnología',desc:'Gobierno de TI, gestión de servicios, arquitectura, seguridad, Azure, AWS y mecanismos tecnológicos.'},
      strategy:{name:'Proyectos y liderazgo',desc:'Gestión de proyectos, consultoría, capacitación, comunicación y colaboración transversal.'},
      fraud:{name:'Fraude',desc:'Prevención y gestión de fraude técnico en Telefónica y modelamiento de fraude en Banco Pichincha.'},
      controls:{name:'Controles',desc:'Diseño y evaluación de controles desde auditoría y gestión de riesgos.'},
      governance:{name:'Gobernanza',desc:'Alineación de procesos y proyectos con gobierno de TI y gestión de riesgos.'},
      ml:{name:'Aprendizaje automático',desc:'Aplicación declarada en iniciativas de prevención de fraude bancario.'},
      dashboards:{name:'Visualización',desc:'Paneles interactivos utilizados para asesorar a la alta dirección en modelamiento de fraude.'},
      bigdata:{name:'Big Data',desc:'Máster en Analítica Visual y Big Data y formación en arquitectura de datos.'},
      cloud:{name:'Cloud AWS / Azure',desc:'Diploma avanzado en computación en la nube con seguridad, automatización y arquitectura de datos.'},
      security:{name:'Seguridad',desc:'Auditorías de seguridad, protección de datos y formación ISO 27000.'},
      api:{name:'APIs',desc:'Competencias declaradas en API Management y fundamentos de API.'},
      projects:{name:'Gestión de proyectos',desc:'Metodologías Scrum y Kanban, gestión de proyectos e identificación de riesgos y dependencias.'},
      consulting:{name:'Consultoría',desc:'Consultoría y capacitación especializada en Global Coaching & Consulting.'},
      teaching:{name:'Docencia',desc:'Docencia universitaria y supervisión de tesis de posgrado.'}
    },
    matrixDomains:{fraud:'Fraude',risk:'Riesgos y gobierno',data:'Analítica',tech:'Tecnología',projects:'Proyectos',teaching:'Docencia'},
    roleNames:{tele:'Prevención y Gestión de Fraude',puce:'Docencia universitaria',bank:'Modelamiento de Fraude',espe:'Supervisión de tesis',corp:'Experto en Auditoría de Tecnología',utpl:'Docencia: fraude y gobernanza',gcc:'Consultoría y capacitación'},
    orgNames:{tele:'Telefónica',puce:'PUCE',bank:'Banco Pichincha',espe:'ESPE',corp:'Pichincha Corp',utpl:'UTPL',gcc:'Global Coaching & Consulting'},
    roleDetails:{
      tele:'Liderazgo de operaciones de fraude técnico, supervisión de procesos, diseño de controles y coordinación con ARCOTEL.',
      puce:'Docencia en el uso y aplicación práctica de tecnologías de la información y comunicación.',
      bank:'Desarrollo de modelos de detección de fraude, aprendizaje automático y paneles interactivos para la alta dirección.',
      espe:'Apoyo y supervisión de tesis de posgrado en sistemas de información e inteligencia de negocios.',
      corp:'Auditorías de TI, negocio y seguridad; metodologías basadas en riesgos y marcos ISO, ITIL, COBIT y CISA.',
      utpl:'Docencia en gestión del riesgo de fraude y gobernanza.',
      gcc:'Consultoría y capacitación en auditoría informática, seguridad, riesgos, fraude y analítica, orientada a fortalecer el control y las decisiones.'
    },
    matrixEvidence:{
      'tele-fraud':'Supervisión de operaciones de fraude técnico y diseño de controles.', 'tele-risk':'Evaluación de riesgos de nuevos productos y diseño de controles.',
      'puce-teaching':'Docencia sobre uso y aplicación de tecnologías de la información.',
      'bank-fraud':'Desarrollo de modelos para identificar fraude.', 'bank-data':'Aprendizaje automático y paneles interactivos para la alta dirección.', 'bank-tech':'Arquitectura y protección de la información.',
      'espe-teaching':'Supervisión de investigación de tesis de posgrado.', 'espe-data':'Tesis en sistemas de información e inteligencia de negocios.',
      'corp-risk':'Auditoría basada en riesgos y evaluación del control interno.', 'corp-data':'Cargo documentado: auditor experto en análisis de datos.', 'corp-tech':'Auditorías de TI y seguridad.',
      'utpl-fraud':'Docencia de riesgo de fraude.', 'utpl-risk':'Docencia de gobernanza.', 'utpl-teaching':'Profesor universitario desde mayo de 2024.',
      'gcc-fraud':'Consultoría y formación en prevención de fraude.', 'gcc-risk':'Consultoría en gestión de riesgos y auditoría.', 'gcc-data':'Consultoría y capacitación en analítica de datos.', 'gcc-tech':'Consultoría en seguridad de la información.', 'gcc-projects':'Diseño y desarrollo de soluciones de consultoría.', 'gcc-teaching':'Capacitación especializada.'
    }
  },
  en:{
    skip:'Skip to content',nav:{value:'Value',visual:'Explore',career:'Career',experience:'Experience',education:'Education'},
    hero:{kicker:'STRATEGY / RISK / TECHNOLOGY / DATA',topline:'EXECUTIVE PERSPECTIVE, TECHNICAL FOUNDATION',title:'Clarity that <em>shapes</em> decisions.',summary:'Consulting across risk management, technology audit, fraud prevention, and projects. I connect the three lines of defense with technology and data-informed decision-making.',cta:'Explore my value proposition',download:'View latest résumé',fact1:'LINES OF DEFENSE',fact2:'MASTER’S DEGREES',fact3:'START OF DOCUMENTED CAREER',quote:'Understand the risk. Interpret the data. Strengthen the decision.',scroll:'SCROLL TO EXPLORE'},
    value:{eyebrow:'01 / VALUE PROPOSITION',title:'One integrated perspective.<br><em>Four strategic conversations.</em>',intro:'Expertise creates value when it answers real business decisions. Choose an executive perspective.',consulting:'CONSULTING',explore:'View professional evidence',rail1t:'Risk with perspective',rail1b:'Experience across the three lines of defense.',rail2t:'Technology with governance',rail2b:'Controls, architecture and continuity.',rail3t:'Data with judgment',rail3b:'Fraud, analytics and informed decisions.'},
    explore:{eyebrow:'02 / INTERACTIVE EXPLORER',title:'One career.<br><em>Multiple connections.</em>',intro:'Three visual perspectives on the 2026 résumé: capability relationships, documented career periods and areas of application. No invented proficiency percentages.',tab1:'Capability network',tab2:'Career timeline',tab3:'Experience matrix',disclosure:'Visualizations are based on the 2026 résumé. No invented percentages or unverified results.'},
    graph:{overline:'CAPABILITY SYSTEM',title:'How the areas of expertise connect',subtitle:'Select a node, drag it or explore a domain.',note:'Edges represent conceptual relationships based on the résumé, not measured proficiency.'},
    chart:{reset:'Reset view'},
    timeline:{overline:'DOCUMENTED TIMELINE',title:'Experience in parallel',subtitle:'Explore corporate roles, teaching and consulting. Periods overlap where documented.',all:'All',corp:'Corporate',acad:'Academic',consult:'Consulting',note:'Dates and organizations are taken from the 2026 résumé. “Present” reflects the status stated there.',selected:'SELECTED',present:'Present',hint:'Select a bar to explore the role'},
    matrix:{overline:'EXPERIENCE TRACEABILITY',title:'Where each discipline appears',subtitle:'Highlighted cells correspond to activities explicitly described in the résumé.',key:'Documented activity',note:'Résumé coverage, not a score or mastery level. Empty cells do not imply an absence of skills.',choose:'Select a highlighted cell for the documented activity',evidence:'DOCUMENTED ACTIVITY'},
    career:{eyebrow:'03 / CAREER',title:'Perspective developed<br><em>through distinct roles.</em>',intro:'Fraud operations, analytical modeling, independent audit and education offer complementary perspectives on strengthening governance and decisions.'},
    cases:{eyebrow:'04 / APPLIED EXPERIENCE',title:'From technical knowledge<br><em>to business relevance.</em>',intro:'Professional areas supported by Jonathan’s career history, without disclosing confidential data or claiming unverified financial outcomes.',all:'All',fraud:'Fraud',risk:'Risk and governance',data:'Analytics',consult:'Consulting',more:'EXPLORE EXPERIENCE',challenge:'CONTEXT / CHALLENGE',approach:'DOCUMENTED ACTIVITIES',value:'PROFESSIONAL CONTRIBUTION',note:'Professional description based on the 2026 résumé; not a measured outcome.',empty:'No experiences match this filter.'},
    edu:{eyebrow:'05 / EDUCATION & CREDENTIALS',title:'Experience keeps evolving.<br><em>So does learning.</em>',intro:'Two master’s degrees, an engineering degree, cloud specialization and continuous learning in security, data, fraud and IT governance.',degrees:'Academic education',cert:'Certifications and additional training',certCount:'10 documented entries',note:'References to COBIT, CISA, PMP and IPMA indicate frameworks or related knowledge, not personal certifications unless explicitly listed as credentials in the résumé.'},
    contact:{eyebrow:'06 / LET’S CONNECT',title:'Meaningful decisions<br><em>start with a conversation.</em>',body:'Open to conversations about consulting, risk, technology, transformation and analytics in financial services and other sectors.',email:'Start a conversation',cv:'View public résumé'},
    footer:{based:'PROFESSIONAL PROFILE · ECUADOR',privacy:'Static site · No cookies, tracking or forms',top:'BACK TO TOP ↑'},
    labels:{strategic:'Strategic perspective',domain:'Domain',ability:'Capability',related:'Related areas',evidence:'Documented activity',now:'Present',years:'Years',academic:'Academic',corporate:'Corporate',consulting:'Consulting',person:'Professional'},
    audiences:{
      ceo:{title:'Make complex risks understandable for better decisions.',body:'Jonathan’s experience in internal controls, projects and the three lines of defense supports a structured view of operational, regulatory and continuity implications before decisions are made.',tags:['Governance','Strategic risk','Transparency','Data-informed decisions']},
      cio:{title:'Align technology with business outcomes.',body:'I connect IT audit, project management, architecture and cloud to assess dependencies, controls and confidence in technology initiatives.',tags:['IT governance','Cloud and security','Project management','Operational continuity']},
      cro:{title:'Understand how fraud emerges and how it is controlled.',body:'Jonathan has worked in technical fraud operations, fraud modeling and independent control assessment.',tags:['Fraud prevention','Controls','Analytical modeling','Resilience']},
      consulting:{title:'Turn specialized expertise into consulting and training.',body:'Jonathan’s consulting and specialized training brings together risk, technology audit, security and analytics to develop practical approaches aligned with organizational goals.',tags:['Assessment','Consulting','Training','Process improvement']}
    },
    domains:{risk:'Risk and governance',data:'Data and analytics',tech:'Technology',strategy:'Projects and leadership'},
    nodes:{
      decisions:{name:'Informed decisions',desc:'Where risk, technology, analytics and project management converge. The unifying value proposition in Jonathan’s professional profile.'},
      risk:{name:'Risk and governance',desc:'Three lines of defense, internal controls, IT audit, fraud prevention and compliance.'},
      data:{name:'Data and analytics',desc:'Fraud modeling, machine learning, information visualization and executive-facing analysis.'},
      tech:{name:'Technology',desc:'IT governance, service management, architecture, information security, Azure and AWS.'},
      strategy:{name:'Projects and leadership',desc:'Project management, consulting, education, communication and cross-functional collaboration.'},
      fraud:{name:'Fraud',desc:'Technical fraud prevention at Telefónica and fraud modeling at Banco Pichincha.'},
      controls:{name:'Controls',desc:'Control design and assessment in audit and risk management.'},
      governance:{name:'Governance',desc:'Aligning processes and initiatives with IT governance and risk.'},
      ml:{name:'Machine learning',desc:'Use documented in bank fraud prevention initiatives.'},
      dashboards:{name:'Visualization',desc:'Interactive dashboards used to advise senior management in fraud modeling.'},
      bigdata:{name:'Big Data',desc:'Master’s in Visual Analytics and Big Data and training in data architecture.'},
      cloud:{name:'Cloud AWS / Azure',desc:'Advanced diploma in cloud computing, security, automation and data architecture.'},
      security:{name:'Security',desc:'Security audits, information protection and ISO 27000 training.'},
      api:{name:'APIs',desc:'Documented skills in API Management and API fundamentals.'},
      projects:{name:'Project management',desc:'Scrum and Kanban, project management and assessment of risks and dependencies.'},
      consulting:{name:'Consulting',desc:'Specialized consulting and training at Global Coaching & Consulting.'},
      teaching:{name:'Teaching',desc:'University teaching and postgraduate thesis supervision.'}
    },
    matrixDomains:{fraud:'Fraud',risk:'Risk and governance',data:'Analytics',tech:'Technology',projects:'Projects',teaching:'Teaching'},
    roleNames:{tele:'Fraud Prevention & Management',puce:'University teaching',bank:'Fraud Modeling',espe:'Thesis supervision',corp:'Technology Audit Expert',utpl:'Teaching: fraud & governance',gcc:'Consulting & training'},
    orgNames:{tele:'Telefónica',puce:'PUCE',bank:'Banco Pichincha',espe:'ESPE',corp:'Pichincha Corp',utpl:'UTPL',gcc:'Global Coaching & Consulting'},
    roleDetails:{
      tele:'Led technical fraud operations, supervised processes, designed controls and coordinated with telecom regulator ARCOTEL.',
      puce:'University teaching on practical applications of information and communication technologies.',
      bank:'Developed fraud-detection models, machine learning applications and interactive dashboards for senior management.',
      espe:'Supported and supervised postgraduate thesis work in information systems and business intelligence.',
      corp:'IT, business and security audits; risk-based methodologies referencing ISO, ITIL, COBIT and CISA.',
      utpl:'University teaching on fraud risk management and governance.',
      gcc:'Specialized consulting and training in IT audit, information security, risk, fraud and analytics to strengthen controls and decision-making.'
    },
    matrixEvidence:{
      'tele-fraud':'Supervised technical fraud operations and designed controls.', 'tele-risk':'Assessed new-product risks and designed controls.',
      'puce-teaching':'Taught practical information and communication technology topics.',
      'bank-fraud':'Developed fraud detection models.', 'bank-data':'Used machine learning and executive-facing interactive dashboards.', 'bank-tech':'Worked with information architecture and information protection.',
      'espe-teaching':'Supervised postgraduate research.', 'espe-data':'Thesis work concerned information systems and business intelligence.',
      'corp-risk':'Risk-based audit and internal control assessment.', 'corp-data':'Documented job title: Expert Auditor in Data Analysis.', 'corp-tech':'Conducted IT and security audits.',
      'utpl-fraud':'Taught fraud risk management.', 'utpl-risk':'Taught governance.', 'utpl-teaching':'University lecturer since May 2024.',
      'gcc-fraud':'Consulting and training in fraud prevention.', 'gcc-risk':'Consulting in risk management and auditing.', 'gcc-data':'Consulting and training in data analytics.', 'gcc-tech':'Consulting in information security.', 'gcc-projects':'Designed and developed consulting solutions.', 'gcc-teaching':'Delivered specialized training.'
    }
  }};
  const roles=[
    {id:'tele',type:'corporate',start:'2016-10',end:'2019-06',skills:['fraud','risk']},
    {id:'puce',type:'academic',start:'2017-09',end:'2018-04',skills:['teaching']},
    {id:'bank',type:'corporate',start:'2019-06',end:'2021-04',skills:['fraud','data','tech']},
    {id:'espe',type:'academic',start:'2021-01',end:'2021-07',skills:['teaching','data']},
    {id:'corp',type:'corporate',start:'2021-04',end:null,skills:['risk','data','tech']},
    {id:'utpl',type:'academic',start:'2024-05',end:null,skills:['fraud','risk','teaching']},
    {id:'gcc',type:'consulting',start:'2025-01',end:null,skills:['fraud','risk','data','tech','projects','teaching']}
  ];
  const networkNodes=[
    {id:'decisions',parent:null,group:'center',radius:63},
    {id:'risk',parent:'decisions',group:'risk',radius:38},
    {id:'data',parent:'decisions',group:'data',radius:38},
    {id:'tech',parent:'decisions',group:'tech',radius:38},
    {id:'strategy',parent:'decisions',group:'strategy',radius:38},
    {id:'fraud',parent:'risk',group:'risk',radius:24},{id:'controls',parent:'risk',group:'risk',radius:24},{id:'governance',parent:'risk',group:'risk',radius:24},
    {id:'ml',parent:'data',group:'data',radius:24},{id:'dashboards',parent:'data',group:'data',radius:24},{id:'bigdata',parent:'data',group:'data',radius:24},
    {id:'cloud',parent:'tech',group:'tech',radius:24},{id:'security',parent:'tech',group:'tech',radius:24},{id:'api',parent:'tech',group:'tech',radius:24},
    {id:'projects',parent:'strategy',group:'strategy',radius:24},{id:'consulting',parent:'strategy',group:'strategy',radius:24},{id:'teaching',parent:'strategy',group:'strategy',radius:24}
  ];
  const domains=['fraud','risk','data','tech','projects','teaching'];
  const profiles={es:[
    {id:'fraudops',tag:'fraud',no:'01',sector:'TELECOMUNICACIONES',org:'Telefónica',title:'Fraude técnico y control preventivo',summary:'Supervisión operativa, diseño de controles y evaluación de riesgos de nuevos productos.',context:'La operación de telecomunicaciones requiere comprender y controlar riesgos de fraude técnico.',approach:'Liderazgo de la operación de fraude técnico, supervisión de procesos, coordinación con ARCOTEL y evaluación de riesgos de nuevos productos.',value:'Experiencia directa desde la gestión del fraude y el diseño de controles en un entorno operativo.'},
    {id:'fraudmodel',tag:'data',no:'02',sector:'SERVICIOS FINANCIEROS',org:'Banco Pichincha',title:'Analítica aplicada al fraude bancario',summary:'Modelos de detección, aprendizaje automático y paneles interactivos para la alta dirección.',context:'La gestión del fraude requiere interpretar información compleja y encontrar señales útiles para las decisiones.',approach:'Desarrollo de modelos para identificar fraude, empleo de técnicas de aprendizaje automático y presentación de paneles interactivos a la dirección.',value:'Experiencia en la intersección entre datos, prevención del fraude y comunicación ejecutiva.'},
    {id:'audit',tag:'risk',no:'03',sector:'BANCA / CONTROL',org:'Pichincha Corp',title:'Auditoría tecnológica basada en riesgos',summary:'Evaluación de TI, negocio y seguridad mediante marcos y metodologías internacionales.',context:'La confianza en los procesos tecnológicos exige evaluación independiente y trazabilidad de riesgos y controles.',approach:'Ejecución de auditorías de TI, negocio y seguridad, con metodologías basadas en riesgos y marcos ISO, ITIL, COBIT y CISA.',value:'Capacidad para evaluar riesgos tecnológicos y comunicar implicaciones para el control y el negocio.'},
    {id:'advisor',tag:'consult',no:'04',sector:'CONSULTORÍA / FORMACIÓN',org:'Global Coaching & Consulting · UTPL',title:'Consultoría y desarrollo de capacidades',summary:'Asesoría y capacitación especializada en seguridad, riesgos, fraude, auditoría y analítica.',context:'Las organizaciones necesitan convertir conocimiento técnico en prácticas comprensibles y transferibles.',approach:'Diseño y desarrollo de soluciones de consultoría y capacitación y docencia en gestión del riesgo de fraude y gobernanza.',value:'Capacidad para combinar asesoría técnica, comunicación y aprendizaje institucional.'}
  ],en:[
    {id:'fraudops',tag:'fraud',no:'01',sector:'TELECOMMUNICATIONS',org:'Telefónica',title:'Technical fraud and preventive controls',summary:'Operational oversight, control design and risk assessment for new products.',context:'Telecom operations require a clear understanding and management of technical fraud risks.',approach:'Led technical fraud operations, supervised processes, coordinated with ARCOTEL and assessed risks associated with new products.',value:'Hands-on experience managing fraud and designing controls in a live operating environment.'},
    {id:'fraudmodel',tag:'data',no:'02',sector:'FINANCIAL SERVICES',org:'Banco Pichincha',title:'Analytics applied to banking fraud',summary:'Detection models, machine learning and executive dashboards.',context:'Fraud risk management depends on finding meaningful signals in complex data.',approach:'Built fraud detection models, applied machine learning techniques and created interactive dashboards for senior management.',value:'Experience at the intersection of data, fraud prevention and executive communication.'},
    {id:'audit',tag:'risk',no:'03',sector:'BANKING / ASSURANCE',org:'Pichincha Corp',title:'Risk-based technology audit',summary:'Assessment of IT, business and security using international frameworks.',context:'Confidence in technology processes requires independent assessment and documented risk and control methods.',approach:'Performed IT, business and security audits using risk-based methods and references such as ISO, ITIL, COBIT and CISA.',value:'Ability to evaluate technology risk and articulate implications for controls and business stakeholders.'},
    {id:'advisor',tag:'consult',no:'04',sector:'CONSULTING / EDUCATION',org:'Global Coaching & Consulting · UTPL',title:'Consulting and capability development',summary:'Specialized advice and training in security, risk, fraud, auditing and analytics.',context:'Organizations need to translate technical expertise into accessible, transferable practices.',approach:'Designed and delivered consulting and training, alongside university teaching in fraud risk management and governance.',value:'Ability to combine technical advisory work, communication and professional learning.'}
  ]};
  const education={es:[
    {year:'2025 — 2026',name:'Diploma Avanzado en Computación en la Nube (AWS y Azure)',org:'UNIR · España',body:'Seguridad, automatización, arquitectura de datos, infraestructura escalable y CI/CD.'},
    {year:'2024 — 2025',name:'Máster en Gestión y Gobernanza de las Tecnologías de la Información',org:'UNIR · España',body:'Gobierno de TI, gestión de riesgos, alineación estratégica, arquitectura empresarial e innovación.'},
    {year:'2017 — 2018',name:'Máster en Analítica Visual y Big Data',org:'UNIR · España',body:'Análisis de datos a gran escala para generar conocimiento y apoyar decisiones estratégicas.'},
    {year:'2011 — 2016',name:'Ingeniería de Sistemas e Informática',org:'Pontificia Universidad Católica del Ecuador',body:'Formación universitaria en ingeniería de sistemas e informática.'}
  ],en:[
    {year:'2025 — 2026',name:'Advanced Diploma in Cloud Computing (AWS & Azure)',org:'UNIR · Spain',body:'Security, automation, data architecture, scalable infrastructure and CI/CD.'},
    {year:'2024 — 2025',name:'Master’s in IT Management and Governance',org:'UNIR · Spain',body:'IT governance, risk management, strategic alignment, enterprise architecture and innovation.'},
    {year:'2017 — 2018',name:'Master’s in Visual Analytics & Big Data',org:'UNIR · Spain',body:'Large-scale data analysis to generate insights and support strategic decisions.'},
    {year:'2011 — 2016',name:'Bachelor’s Degree in Systems and Information Technology Engineering',org:'Pontifical Catholic University of Ecuador',body:'University education in systems and information technology engineering.'}
  ]};
  const certificates={es:[
    ['2025','COSO Fraud Risk Management · ACFE','Gestión de riesgos de fraude y controles internos.'],
    ['2025','Gestión de Proyectos Digitales · MIU City University Miami','Metodologías ágiles aplicadas a proyectos digitales.'],
    ['2025','Microsoft Certified · Azure Fundamentals','Fundamentos de computación en la nube.'],
    ['2024','Certificate in Leadership · MIU City University Miami','Comunicación y motivación de equipos.'],
    ['2023','Certified Big Data Professional (CDMP)','Fundamentos y arquitectura de Big Data.'],
    ['2019','Profesional Power BI','Análisis y visualización de datos.'],
    ['2019','R Users Group Ecuador & DS Analytics','Estadística aplicada con R.'],
    ['2018','Auditor Líder ISO 27000','Seguridad de la información.'],
    ['2018','Auditor Líder ISO 20000','Gestión de servicios TI.'],
    ['2015','ITIL Foundation','Gestión y calidad de servicios de TI.']
  ],en:[
    ['2025','COSO Fraud Risk Management · ACFE','Fraud risk and internal controls.'],
    ['2025','Digital Project Management · MIU City University Miami','Agile methodologies for digital projects.'],
    ['2025','Microsoft Certified · Azure Fundamentals','Cloud computing fundamentals.'],
    ['2024','Certificate in Leadership · MIU City University Miami','Communication and team motivation.'],
    ['2023','Certified Big Data Professional (CDMP)','Big Data concepts and architecture.'],
    ['2019','Power BI Professional','Data analysis and visualization.'],
    ['2019','R Users Group Ecuador & DS Analytics','Applied statistics using R.'],
    ['2018','Lead Auditor ISO 27000','Information security.'],
    ['2018','Lead Auditor ISO 20000','IT service management.'],
    ['2015','ITIL Foundation','IT service management and quality.']
  ]};
  const shortTitles={es:{decisions:'Decisiones',risk:'Riesgos',data:'Datos',tech:'Tecnología',strategy:'Proyectos',fraud:'Fraude',controls:'Controles',governance:'Gobierno',ml:'Machine learning',dashboards:'Dashboards',bigdata:'Big Data',cloud:'Cloud',security:'Seguridad',api:'APIs',projects:'Proyectos',consulting:'Consultoría',teaching:'Docencia'},en:{decisions:'Decisions',risk:'Risk',data:'Data',tech:'Technology',strategy:'Projects',fraud:'Fraud',controls:'Controls',governance:'Governance',ml:'ML',dashboards:'Dashboards',bigdata:'Big Data',cloud:'Cloud',security:'Security',api:'APIs',projects:'Projects',consulting:'Consulting',teaching:'Teaching'}};
  const colors=()=>({ink:getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()||'#192821',muted:getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()||'#66736a',line:getComputedStyle(document.documentElement).getPropertyValue('--line').trim()||'#d6dbd0',sage:getComputedStyle(document.documentElement).getPropertyValue('--sage').trim()||'#7f9466'});
  STR.es.graph.relatedCase='Ver caso relacionado';
  STR.en.graph.relatedCase='View related case';
  STR.es.cases.showAll='Ver más casos';
  STR.en.cases.showAll='View more cases';
  STR.es.cases.showLess='Ver solo los destacados';
  STR.en.cases.showLess='Show featured cases';
  STR.es.hero.specialty="Gobierno y Transformación Tecnológica | Gestión de Portafolio y Proyectos | IA & Data | Riesgo y Auditoría TI | Banca";
  STR.en.hero.specialty="Technology Governance & Transformation | Portfolio & Project Management | AI & Data | IT Risk & Audit | Banking";
  STR.es.hero.download='Ver CV';
  STR.en.hero.download='View résumé';
  STR.es.hero.summary="Soy consultor y auditor con más de 12 años de experiencia en gestión de riesgos, auditoría tecnológica, prevención de fraude y dirección de proyectos en los sectores financiero y de telecomunicaciones.";
  STR.es.hero.profile1="Mi experiencia en la primera, segunda y tercera línea de defensa me permite conectar la estrategia con la tecnología, los riesgos, los controles y el gobierno para apoyar decisiones y llevar a cabo iniciativas de alto impacto.";
  STR.es.hero.profile2="He participado en el diseño y la implementación de soluciones para fortalecer los controles, mejorar la eficiencia operativa, prevenir riesgos y fraude y tomar decisiones basadas en datos.";
  STR.es.hero.profile3="Combino visión estratégica, análisis crítico, conocimiento tecnológico y liderazgo colaborativo para convertir riesgos y datos en decisiones concretas que fortalezcan la resiliencia de las organizaciones y generen valor sostenible.";
  STR.en.hero.summary="I am a consultant and auditor with more than 12 years of experience in risk management, technology audit, fraud prevention and project management in financial services and telecommunications.";
  STR.en.hero.profile1="My experience across the first, second and third lines of defense helps me connect strategy with technology, risk, controls and governance to support decisions and deliver high-impact initiatives.";
  STR.en.hero.profile2="I have helped design and implement solutions to strengthen controls, improve operational efficiency, prevent risk and fraud, and support data-informed decisions.";
  STR.en.hero.profile3="I combine strategic thinking, critical analysis, technical expertise and collaborative leadership to turn risk insights and data into decisions that strengthen organizational resilience and create lasting value.";
  STR.es.hero.cta='Ver mis proyectos';
  STR.es.nav.experience='Proyectos';
  STR.en.nav.experience='Projects';
  STR.en.hero.cta='View my projects';
  STR.es.value.title='Áreas de aporte';
  STR.en.value.title='Areas of contribution';
  STR.es.explore.title='Áreas de experiencia';
  STR.en.explore.title='Explore the experience';
  STR.es.career.title='Trayectoria profesional';
  STR.en.career.title='Career history';
  STR.es.cases.title='Muestras de trabajo';
  STR.en.cases.title='Selected work';
  STR.es.edu.title='Formación';
  STR.en.edu.title='Education';
  STR.es.contact.title='Contacto';
  STR.en.contact.title='Contact';
  STR.es.contact.body='Contacto para consultoría, riesgos, tecnología y analítica.';
  STR.en.contact.body='Contact for consulting, risk, technology and analytics.';
  STR.es.graph.title='Mapa de capacidades';
  STR.en.graph.title='Capability map';
  STR.es.graph.subtitle='Selecciona una capacidad para explorar sus conexiones.';
  STR.en.graph.subtitle='Select a capability to explore its connections.';
  STR.es.timeline.subtitle='Filtra por tipo de experiencia.';
  STR.en.timeline.subtitle='Filter by type of experience.';
  STR.es.matrix.subtitle='Selecciona una celda marcada para ver la actividad.';
  STR.en.matrix.subtitle='Select a marked cell to see the activity.';
  function tr(key){return key.split('.').reduce((a,k)=>a?.[k],STR[state.lang])??key;}
  function setText(node,text){if(node)node.textContent=text;}
  function updateText(){document.documentElement.lang=state.lang;document.title=state.lang==='es'?'Jonathan López | Riesgos · Tecnología · Analítica':'Jonathan López | Risk · Technology · Analytics';
    $$('[data-i18n]').forEach(el=>setText(el,tr(el.dataset.i18n)));$$('[data-i18n-html]').forEach(el=>{el.innerHTML=tr(el.dataset.i18nHtml);});
    $('meta[name="description"]').setAttribute('content',state.lang==='es'?'Jonathan López: consultoría en riesgos, auditoría tecnológica, fraude, gestión de proyectos y analítica.':'Jonathan López: consulting in risk management, technology audit, fraud prevention, projects and analytics.');
    $$('[data-lang]').forEach(b=>{const active=b.dataset.lang===state.choice;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    const net=$('#networkSvg'),tim=$('#timelineSvg'),mat=$('#matrixSvg');net.setAttribute('aria-label',state.lang==='es'?'Red interactiva de capacidades profesionales':'Interactive professional capability network');tim.setAttribute('aria-label',state.lang==='es'?'Cronología de experiencia profesional':'Professional experience timeline');mat.setAttribute('aria-label',state.lang==='es'?'Matriz de organizaciones y experiencia':'Organizations and experience matrix');
    $('#menuToggle').setAttribute('aria-label',state.lang==='es'?'Abrir menú':'Open menu');$('#themeToggle').setAttribute('aria-label',state.lang==='es'?'Cambiar tema':'Toggle theme');}
  const countries={
    pe:{es:'Perú',en:'Peru',region:'americas'},
    co:{es:'Colombia',en:'Colombia',region:'americas'},
    pa:{es:'Panamá',en:'Panama',region:'americas'},
    us:{es:'Estados Unidos',en:'United States',region:'americas'},
    es:{es:'España',en:'Spain',region:'europe'}
  };
  const internationalSpecialties=[
    {es:['Riesgos tecnológicos y banca digital','Evaluación de riesgos en servicios financieros digitales y en la tecnología que los soporta.'],en:['Technology risk and digital banking','Assessment of risks in digital financial services and the technology that supports them.']},
    {es:['Riesgo operativo y evaluación de controles','Evaluación del diseño y funcionamiento de controles en procesos bancarios.'],en:['Operational risk and control assessment','Assessment of how controls are designed and operate within banking processes.']},
    {es:['Prevención y detección de fraude','Evaluación de controles preventivos y mecanismos de detección de operaciones inusuales.'],en:['Fraud prevention and detection','Assessment of preventive controls and mechanisms for detecting unusual activity.']},
    {es:['Gobierno de tecnología','Evaluación de responsabilidades, decisiones y supervisión en la gestión de TI.'],en:['Technology governance','Assessment of responsibilities, decision-making and oversight in IT management.']},
    {es:['Ciclo de vida del software','Evaluación de controles en el desarrollo, las pruebas y el despliegue de cambios.'],en:['Software development lifecycle','Assessment of controls across development, testing and change deployment.']}
  ];
  const mapViews={
    world:{es:'Mundo',en:'World'},
    americas:{es:'América',en:'Americas'},
    europe:{es:'Europa',en:'Europe'}
  };
  let selectedCountry=null;
  let selectedMapView='world';
  let selectedSpecialty=0;

  function setMapView(view){
    selectedMapView=view;
    $('.international-map').dataset.view=view;
    $$('[data-map-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mapView===view)));
    $$('.country-marker').forEach(button=>{
      button.hidden=view!=='world'&&countries[button.dataset.country].region!==view;
    });
  }

  function selectCountry(code){
    selectedCountry=code;
    const country=countries[code];
    if(country&&selectedMapView!=='world'&&selectedMapView!==country.region)setMapView(country.region);
    const es=state.lang==='es';
    setText($('#countryName'),country?.[state.lang]??(es?'Países donde revisé entidades bancarias':'Countries where I reviewed banking institutions'));
    setText($('#countryWork'),country
      ?(es?'Realicé auditorías en entidades bancarias de '+country.es+' para identificar riesgos tecnológicos y evaluar los controles que los mitigan.':'I conducted audits at banking institutions in '+country.en+' to identify technology risks and assess the controls that mitigate them.')
      :(es?'Selecciona un país en el mapa o en la lista.':'Select a country on the map or in the list.'));
    $$('[data-country]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.country===code)));
  }

  function selectSpecialty(index){
    selectedSpecialty=index;
    setText($('#specialtyDescription'),internationalSpecialties[index][state.lang][1]);
    $$('[data-specialty]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.specialty)===index)));
  }

  function renderInternational(){
    const es=state.lang==='es';
    setText($('#internationalTitle'),es?'Experiencia internacional':'International experience');
    setText($('#internationalNav'),es?'Internacional':'International');
    setText($('#internationalIntro'),es?'Revisiones a entidades bancarias en cinco países de América y Europa.':'Banking institution reviews across five countries in the Americas and Europe.');
    setText($('#specialtyTitle'),es?'Áreas de especialidad':'Areas of expertise');
    $('#countryOptions').replaceChildren(...Object.entries(countries).map(([code,country])=>{
      const button=elt('button','country-option',country[state.lang]);
      button.type='button';
      button.dataset.country=code;
      button.addEventListener('click',()=>selectCountry(code));
      return button;
    }));
    $$('.country-marker').forEach(button=>button.setAttribute('aria-label',countries[button.dataset.country][state.lang]));
    $$('[data-map-view]').forEach(button=>setText(button,mapViews[button.dataset.mapView][state.lang]));
    $('#specialtyOptions').replaceChildren(...internationalSpecialties.map((specialty,index)=>{
      const button=elt('button','specialty-option',specialty[state.lang][0]);
      button.type='button';
      button.dataset.specialty=index;
      button.addEventListener('click',()=>selectSpecialty(index));
      return button;
    }));
    setMapView(selectedMapView);
    selectCountry(selectedCountry);
    selectSpecialty(selectedSpecialty);
  }

  function setLang(choice){state.choice=choice;state.lang=choice==='auto'?languageFromBrowser():choice;updateText();renderInternational();renderAllCharts();renderCareer();renderCases();renderEducation();if(state.modalOpen&&state.currentCase)showModal(state.currentCase,true);}
  function dateLabel(start,end){const dt=s=>{const [year,mon]=s.split('-').map(Number);return (state.lang==='es'?['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'])[mon-1]+' '+year;};return dt(start)+' — '+(end?dt(end):tr('timeline.present'));}
  function renderCareer(){const box=$('#careerGrid');box.replaceChildren();const order=['corp','gcc','utpl','espe','bank','tele'];order.forEach((id,i)=>{const role=roles.find(r=>r.id===id),card=elt('article','career-card'+(id==='corp'?' highlight':''));const nr=elt('span','card-index',tr('orgNames.'+id));const h=elt('h3','',tr('roleNames.'+id));const p=elt('p','',tr('roleDetails.'+id));const dt=elt('small','',dateLabel(role.start,role.end));card.append(nr,h,p,dt);box.append(card);});}
  const casePictures={
    fraudops:'assets/muestra-fraude-telefonia.webp',
    advisor:'assets/muestra-coaching.webp'
  };

  function dashboardSample(expanded,es){
    const panel=elt('section','project-panel');
    panel.append(elt('strong','project-panel-title',es?'Monitoreo de fraude transaccional':'Transaction fraud monitoring'));
    const filters=elt('div','project-tabs');
    const metrics=elt('div','project-metrics');
    const breakdown=elt('div','project-breakdown');
    breakdown.setAttribute('aria-live','polite');
    const views=es?['Supervisión de alertas','Patrones detectados']:['Alert oversight','Detected patterns'];
    const data=[
      {metrics:es?[['Alertas generadas','120'],['Fraudes confirmados','24'],['Atención media','6 h']]:[['Alerts generated','120'],['Confirmed fraud','24'],['Avg. handling','6 h']],
        rows:es?[['En revisión',18],['Revisadas',102]]:[['In review',18],['Reviewed',102]],unit:es?'Estado de las alertas':'Alert status'},
      {metrics:es?[['Casos confirmados','24'],['Patrones','2']]:[['Confirmed cases','24'],['Patterns','2']],
        rows:es?[['Patrón A',15],['Patrón B',9]]:[['Pattern A',15],['Pattern B',9]],unit:es?'Casos confirmados por patrón':'Confirmed cases by pattern'}
    ];
    function select(index){
      const view=data[index];
      [...filters.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
      metrics.replaceChildren(...view.metrics.map(([label,value])=>{
        const item=elt('div','project-kpi');
        item.append(elt('strong','',value),elt('span','',label));
        return item;
      }));
      const table=elt('table','project-table');
      table.append(elt('caption','',view.unit));
      const body=elt('tbody');
      view.rows.forEach(([label,value])=>{
        const row=elt('tr');
        const labelCell=elt('th','',label);
        labelCell.scope='row';
        const chartCell=elt('td','project-chart-cell');
        const bar=elt('progress','');
        bar.max=view.rows.reduce((total,item)=>total+item[1],0);
        bar.value=value;
        bar.setAttribute('aria-label',label);
        chartCell.append(bar);
        row.append(labelCell,chartCell,elt('td','project-table-value',String(value)));
        body.append(row);
      });
      table.append(body);
      breakdown.replaceChildren(table);
    }
    if(expanded){
      filters.setAttribute('role','group');
      filters.setAttribute('aria-label',es?'Vista del tablero':'Dashboard view');
      views.forEach((label,index)=>{
        const button=elt('button','',label);
        button.type='button';
        if(index===views.length-1)button.classList.add('sample-last');
        button.addEventListener('click',()=>select(index));
        filters.append(button);
      });
      panel.append(filters);
    }
    panel.append(metrics,breakdown,elt('small','project-note',es?'SQL Server · Power BI · Datos de ejemplo':'SQL Server · Power BI · Sample data'));
    select(0);
    return panel;
  }

  function reportSample(es){
    const panel=elt('section','project-panel');
    panel.append(elt('strong','project-panel-title',es?'Informe de hallazgos':'Findings report'));
    const rows=es?[
      ['Prioritario','Accesos incompatibles con el cargo','Revisar permisos y reforzar la aprobación'],
      ['En seguimiento','Cambios sin pruebas completas','Completar las pruebas antes del despliegue'],
      ['Validado','Revisión de accesos aplicada','Comprobar que opere según lo previsto']
    ]:[
      ['Priority','Access inconsistent with job duties','Review permissions and strengthen approvals'],
      ['In progress','Changes without complete testing','Complete tests before deployment'],
      ['Verified','Access review in place','Check that it operates as intended']
    ];
    const list=elt('ul','project-findings');
    rows.forEach(([status,title,action],i)=>{
      const item=elt('li','');
      const label=elt('span','project-status '+['critical','pending','verified'][i],status);
      const copy=elt('div','');
      copy.append(elt('strong','',title),elt('span','',action));
      item.append(label,copy);
      list.append(item);
    });
    panel.append(list,elt('small','project-note',es?'Ejemplo de semaforización':'Illustrative status report'));
    return panel;
  }

  function sampleVisual(id,expanded){
    const es=state.lang==='es';
    if(id==='fraudmodel')return dashboardSample(expanded,es);
    if(id==='audit')return reportSample(es);
    const picture=elt('figure','project-photo');
    const img=elt('img');
    img.src=casePictures[id];
    img.loading='lazy';
    img.width=1200;
    img.height=675;
    const telecom=id==='fraudops';
    img.alt=es?(telecom?'Consola de investigación con relaciones entre eventos y casos':'Instructor capacitando a un grupo de profesionales durante un taller'):(telecom?'Investigation console showing relationships between events and cases':'Instructor training a group of professionals during a workshop');
    picture.append(img,elt('figcaption','project-note',es?(telecom?'Recreación ilustrativa de la herramienta':'Imagen ilustrativa de un taller'):(telecom?'Illustrative recreation of the tool':'Illustrative workshop image')));
    return picture;
  }

  function renderCases(){
    const grid=$('#caseGrid');
    const index=$('#caseIndex');
    const es=state.lang==='es';
    index.setAttribute('aria-label',es?'Ir a una muestra de trabajo':'Go to a work sample');
    index.replaceChildren();
    grid.replaceChildren();
    const projects=['audit','advisor','fraudmodel','fraudops'];
    projects.map(id=>profiles[state.lang].find(c=>c.id===id)).forEach(c=>{
      const sample=portfolioStudies[c.id][state.lang];
      const card=elt('article','case-card');
      card.id='trabajo-'+c.id;
      card.tabIndex=-1;
      const jump=elt('a','',sample.label);
      jump.href='#'+card.id;
      index.append(jump);
      const header=elt('div','case-top');
      const sector=c.id==='audit'?(es?'Tercera línea de defensa':'Third line of defense'):c.sector;
      header.append(elt('span','case-number',c.org),elt('span','case-tag',sector));
      const body=elt('div','case-body');
      body.append(elt('h3','',sample.title));
      if(sample.result)body.append(elt('p','project-result',sample.result));
      const overview=elt('dl','project-overview');
      overview.append(
        elt('dt','',es?'Mi rol':'My role'),elt('dd','',sample.brief),
        elt('dt','',es?'Mejora del proceso':'Process improvement'),elt('dd','',sample.process),
        elt('dt','',es?'Valor para la organización':'Value to the organization'),elt('dd','',sample.summaryValue??sample.value)
      );
      body.append(overview);
      const button=elt('button','case-detail',sample.action);
      button.type='button';
      button.setAttribute('aria-haspopup','dialog');
      button.setAttribute('aria-label',button.textContent+' · '+sample.title);
      button.addEventListener('click',()=>showModal(c.id));
      card.append(header,body,sampleVisual(c.id,false),button);
      grid.append(card);
    });
  }

  function showModal(id,preserveFocus=false){
    const c=profiles[state.lang].find(item=>item.id===id);
    if(!c)return;
    const sample=portfolioStudies[id][state.lang],es=state.lang==='es';
    state.currentCase=id;
    if(!preserveFocus)state.lastFocus=document.activeElement;
    state.modalOpen=true;
    setText($('#modalTitle'),sample.title);
    const line=es?'Tercera línea de defensa':'Third line of defense';
    setText($('#modalOrg'),id==='audit'?c.org+' · '+line:c.org);
    const blocks=$('#modalBlocks');
    const followUp=elt('section','case-follow-up');
    if(sample.indicator&&sample.improvement)followUp.append(
      elt('h3','sample-heading',es?'Indicadores de seguimiento':'Monitoring indicators'),
      elt('p','sample-role',sample.indicator),
      elt('h3','sample-heading',es?'Mejora continua':'Continuous improvement'),
      elt('p','sample-role',sample.improvement)
    );
    blocks.replaceChildren(
      elt('h3','sample-heading',es?'Mi rol y aporte':'My role and contribution'),
      elt('p','sample-role',sample.role),
      elt('h3','sample-heading',es?'Mejora del proceso y valor para la organización':'Process improvement and organizational value'),
      elt('p','sample-role',sample.value),sampleVisual(id,true),
      followUp
    );
    if(sample.criteria){
      const criteria=elt('section','project-criteria');
      const list=elt('dl','');
      sample.criteria.forEach(([name,use])=>list.append(elt('dt','',name),elt('dd','',use)));
      criteria.append(elt('h3','sample-heading',es?'Criterios de evaluación':'Assessment criteria'),list);
      blocks.insertBefore(criteria,followUp);
    }
    if(sample.recovery){
      blocks.insertBefore(elt('h3','sample-heading',es?'Seguimiento de pérdidas y recuperaciones':'Loss and recovery tracking'),followUp);
      blocks.insertBefore(elt('p','sample-role',sample.recovery),followUp);
    }
    if(sample.frameworks){
      const frameworks=elt('section','project-frameworks');
      const items=elt('ul','');
      sample.frameworks.forEach(name=>items.append(elt('li','',name)));
      frameworks.append(elt('h3','sample-heading',sample.frameworkTitle??(es?'Marcos y estándares utilizados':'Frameworks and standards used')),items);
      blocks.append(frameworks);
    }
    if(!followUp.childElementCount)followUp.remove();
    if(sample.benefit)blocks.prepend(elt('p','case-benefit',sample.benefit));
    if(sample.result)blocks.insertBefore(elt('p','project-result',sample.result),blocks.children[1]);
    $('#modalBackdrop').classList.remove('hidden');
    $('#modalBackdrop').setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    $('#caseModal').scrollTop=0;
    $('#caseModal').focus();
  }
  function closeModal(){state.modalOpen=false;$('#modalBackdrop').classList.add('hidden');$('#modalBackdrop').setAttribute('aria-hidden','true');document.body.style.overflow='';state.lastFocus?.focus?.();}
  function renderEducation(){const ds=$('#degreeList'),cs=$('#certGrid');ds.replaceChildren();cs.replaceChildren();education[state.lang].forEach(d=>{const item=elt('article','degree');item.append(elt('div','degree-year',d.year));const cont=elt('div');cont.append(elt('h4','',d.name),elt('p','degree-org',d.org),elt('p','',d.body));item.append(cont);ds.append(item);});certificates[state.lang].forEach(c=>{const item=elt('div','cert-item');const ct=elt('div');ct.append(elt('h4','',c[1]),elt('p','',c[2]));item.append(elt('div','cert-year',c[0]),ct,elt('span','cert-arrow','↗'));cs.append(item);});}
  const compactNetwork=matchMedia('(max-width: 640px)');
  const networkIndex=new Map(networkNodes.map(node=>[node.id,node]));
  const capabilityColors={risk:'#f0bd83',data:'#81d9cf',tech:'#a6c4ff',strategy:'#d5baff',center:'#eef3ff'};
  const capabilityLinks=[
    ['fraud','ml'],['controls','security'],['governance','consulting'],
    ['cloud','projects'],['dashboards','consulting']
  ];

  function renderNetworkDetail(){
    const current=networkIndex.get(state.graphSelected)||networkNodes[0];
    const children=networkNodes.filter(node=>node.parent===current.id).map(node=>node.id);
    const connected=capabilityLinks.filter(pair=>pair.includes(current.id)).map(pair=>pair.find(id=>id!==current.id));
    const activeIds=new Set([current.id,current.parent,...children,...connected]);
    const detail=$('#networkDetail');
    detail.dataset.group=current.group;
    setText($('#netType'),tr('labels.'+(current.group==='center'?'strategic':current.parent==='decisions'?'domain':'ability')));
    setText($('#netTitle'),tr('nodes.'+current.id+'.name'));
    setText($('#netDescription'),tr('nodes.'+current.id+'.desc'));

    const caseByCapability={
      fraud:'fraudops',data:'fraudmodel',ml:'fraudmodel',dashboards:'fraudmodel',
      risk:'audit',tech:'audit',controls:'audit',governance:'audit',
      security:'audit',consulting:'advisor',teaching:'advisor'
    };
    const relatedCase=caseByCapability[current.id];
    const caseButton=$('#netCase');
    caseButton.classList.toggle('hidden',!relatedCase);
    caseButton.onclick=relatedCase?()=>showModal(relatedCase):null;

    const ids=children.length?children:[current.parent,...connected].filter(Boolean);
    $('#netRelated').replaceChildren(...ids.map(id=>{
      const button=elt('button','capability-related',tr('nodes.'+id+'.name'));
      button.type='button';
      button.addEventListener('click',()=>{
        selectNetwork(id);
        document.querySelector('.network-node[data-id="'+id+'"]').focus({preventScroll:true});
      });
      return button;
    }));

    $$('.network-node').forEach(node=>{
      const selected=node.dataset.id===current.id;
      node.classList.toggle('selected',selected);
      node.classList.toggle('muted-node',current.id!=='decisions'&&!activeIds.has(node.dataset.id));
      node.setAttribute('aria-pressed',String(selected));
    });
    $$('.network-link').forEach(link=>{
      const {source,target}=link.dataset;
      const active=source===current.id||target===current.id;
      link.classList.toggle('highlight',active);
    });
  }

  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const motionEasing='cubic-bezier(.22,.72,.24,1)';

  function animateMotion(element,frames,duration){
    if(reducedMotion.matches||!element.animate)return;
    element.getAnimations().filter(animation=>animation.id==='portfolio-motion').forEach(animation=>animation.cancel());
    const animation=element.animate(frames,{duration,easing:motionEasing});
    animation.id='portfolio-motion';
  }

  function selectNetwork(id){
    if(state.graphSelected===id)return;
    state.graphSelected=id;
    renderNetworkDetail();
    const root=$('#networkSvg');
    root.querySelectorAll('.connection-trace').forEach(path=>path.remove());
    if(reducedMotion.matches)return;
    root.querySelectorAll('.network-link.highlight').forEach(path=>{
      const trace=svg('path',{
        class:'connection-trace',d:path.getAttribute('d'),stroke:path.getAttribute('stroke'),
        pathLength:1,'aria-hidden':'true'
      },path.parentNode);
      if(path.dataset.target===id)trace.classList.add('reverse');
      trace.addEventListener('animationend',()=>trace.remove(),{once:true});
    });
    animateMotion($('#networkDetail'),[{opacity:.72,transform:'translateY(4px)'},{opacity:1,transform:'none'}],250);
  }

  function applyTimelineFilter(button){
    const type=button.dataset.type;
    if(type===state.timelineFilter)return;
    const previousRows=new Map($$('.timeline-row').map(row=>[row.dataset.role,row.getBoundingClientRect().top]));
    state.timelineFilter=type;
    $$('#timelineFilters button').forEach(filter=>{
      const active=filter===button;
      filter.classList.toggle('active',active);
      filter.setAttribute('aria-pressed',String(active));
    });
    if(!roles.some(role=>role.id===state.roleSelected&&(type==='all'||role.type===type))){
      state.roleSelected=roles.find(role=>role.type===type)?.id??roles[0].id;
    }
    renderTimeline();
    $$('.timeline-row').forEach(row=>{
      const previous=previousRows.get(row.dataset.role);
      const delta=previous===undefined?8:previous-row.getBoundingClientRect().top;
      animateMotion(row,[{transform:`translateY(${delta}px)`,opacity:previous===undefined?0:1},{transform:'none',opacity:1}],340);
    });
  }

  function renderNetwork(){
    const root=$('#networkSvg');
    const compact=compactNetwork.matches;
    const width=compact?360:960;
    const height=compact?484:432;
    const center=[width/2,compact?34:216];
    const points=new Map([['decisions',{x:center[0],y:center[1],w:compact?138:142,h:46}]]);
    const d3=window.d3;
    const horizontal=d3?.linkHorizontal();
    const vertical=d3?.linkVertical();
    root.replaceChildren();
    root.setAttribute('viewBox',`0 0 ${width} ${height}`);
    root.setAttribute('aria-label',state.lang==='es'?'Mapa interactivo de capacidades':'Interactive capability map');

    const backdrop=svg('g',{'aria-hidden':'true'},root);
    const edges=svg('g',{'aria-hidden':'true'},root);
    const cards=svg('g',{},root);
    const curve=(start,end,layout)=>{
      const generator=layout==='vertical'?vertical:horizontal;
      if(generator)return generator({source:start,target:end});
      const midX=(start[0]+end[0])/2,midY=(start[1]+end[1])/2;
      const handles=layout==='vertical'?`${start[0]} ${midY} ${end[0]} ${midY}`:`${midX} ${start[1]} ${midX} ${end[1]}`;
      return `M ${start.join(' ')} C ${handles} ${end.join(' ')}`;
    };
    function edge(source,target,path,group,cross=false){
      svg('path',{
        class:cross?'network-link cross-link':'network-link',
        'data-source':source,'data-target':target,stroke:capabilityColors[group],d:path
      },edges);
    }

    if(!compact){
      [98,117,137].forEach(radius=>svg('circle',{cx:center[0],cy:center[1],r:radius,class:'capability-orbit'},backdrop));
    }
    networkNodes.filter(node=>node.parent==='decisions').forEach((domain,index)=>{
      const children=networkNodes.filter(node=>node.parent===domain.id);
      const left=index%2===0;
      const upper=index<2;
      const side=left?-1:1;
      const x=compact?(left?88:272):(left?286:674);
      const y=compact?(upper?97:292):(upper?107:325);
      const hubWidth=compact?150:138;
      const leafWidth=compact?146:158;
      const leafX=compact?x:(left?103:857);
      points.set(domain.id,{x,y,w:hubWidth,h:42});

      if(compact){
        const lane=y-33;
        edge('decisions',domain.id,`M ${center[0]} 57 V ${lane} H ${x} V ${y-21}`,domain.group);
      }else{
        edge('decisions',domain.id,curve([center[0]+side*71,center[1]],[x-side*hubWidth/2,y],'horizontal'),domain.group);
      }

      const range=compact?[y+47,y+137]:[y-61,y+61];
      const scale=d3?.scalePoint().domain(children.map(node=>node.id)).range(range);
      children.forEach((child,i)=>{
        const childY=scale?scale(child.id):range[0]+i*(range[1]-range[0])/(children.length-1);
        points.set(child.id,{x:leafX,y:childY,w:leafWidth,h:34});
        if(compact){
          const rail=x-leafWidth/2-9;
          edge(domain.id,child.id,`M ${x-hubWidth/2} ${y} H ${rail} V ${childY} H ${x-leafWidth/2}`,domain.group);
        }else{
          edge(domain.id,child.id,curve([x+side*hubWidth/2,y],[leafX-side*leafWidth/2,childY],'horizontal'),domain.group);
        }
      });
    });

    capabilityLinks.forEach(([source,target])=>{
      const a=points.get(source),b=points.get(target);
      edge(source,target,curve([a.x,a.y],[b.x,b.y],compact?'vertical':'horizontal'),networkIndex.get(source).group,true);
    });

    networkNodes.forEach(node=>{
      const {x,y,w,h}=points.get(node.id);
      const type=node.id==='decisions'?'central':node.parent==='decisions'?'domain':'leaf';
      const group=svg('g',{
        class:`network-node ${type}`,transform:`translate(${x},${y})`,
        'data-id':node.id,'data-group':node.group,role:'button',tabindex:'0',
        'aria-label':tr('nodes.'+node.id+'.name')
      },cards);
      svg('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:8},group);
      if(type==='domain')svg('circle',{cx:-w/2+16,cy:0,r:3.5,class:'capability-dot'},group);
      const label=svg('text',{x:type==='domain'?5:0,y:1,'dominant-baseline':'middle'},group);
      label.textContent=node.id==='strategy'?(state.lang==='es'?'Gestión':'Management'):shortTitles[state.lang][node.id];
      group.addEventListener('click',()=>selectNetwork(node.id));
      group.addEventListener('keydown',event=>{
        if(event.key==='Enter'||event.key===' '){
          event.preventDefault();
          selectNetwork(node.id);
        }
      });
    });
    renderNetworkDetail();
  }
  function dateObj(s){const [y,m]=s.split('-').map(Number);return new Date(y,m-1,1);}
  function maxDate(){return new Date(2026,10,18);}
  function renderTimeline(){const root=$('#timelineSvg');root.replaceChildren();const c=colors();const data=roles.filter(r=>state.timelineFilter==='all'||r.type===state.timelineFilter).sort((a,b)=>dateObj(a.start)-dateObj(b.start));const width=1150,left=278,right=1104,top=82,row=55,height=top+data.length*row+70;root.setAttribute('width',width);root.setAttribute('height',height);root.setAttribute('viewBox',`0 0 ${width} ${height}`);
    const start=new Date(2016,0,1),end=new Date(2027,0,1);let x;
    if(window.d3?.scaleTime){x=window.d3.scaleTime().domain([start,end]).range([left,right]);}else{x=dt=>left+(dt-start)/(end-start)*(right-left);}
    const axisY=height-48;
    for(let y=2016;y<=2026;y++){const xx=x(new Date(y,0,1));svg('line',{x1:xx,y1:top-25,x2:xx,y2:axisY,stroke:c.line,'stroke-dasharray':'2 7'},root);}
    if(window.d3?.axisBottom){window.d3.select(root).append('g').attr('transform',`translate(0,${axisY})`).call(window.d3.axisBottom(x).ticks(window.d3.timeYear.every(1)).tickFormat(window.d3.timeFormat('%Y'))).call(g=>g.select('.domain').attr('stroke',c.line)).call(g=>g.selectAll('.tick line').attr('stroke',c.line)).call(g=>g.selectAll('.tick text').attr('fill',c.muted).style('font-size','11px'));}else{svg('line',{x1:left,y1:axisY,x2:right,y2:axisY,stroke:c.line},root);for(let year=2016;year<=2026;year++){const xx=x(new Date(year,0,1));let t=svg('text',{x:xx,y:axisY+22,'text-anchor':'middle',fill:c.muted,'font-size':11},root);t.textContent=year;}}
    data.forEach((r,i)=>{const yy=top+i*row;const lane=svg('g',{class:'timeline-row','data-role':r.id},root);const x1=x(dateObj(r.start)),x2=x(r.end?dateObj(r.end):maxDate());const color={corporate:'#82a9df',academic:'#a78bd1',consulting:'#d6ac79'}[r.type];let text=svg('text',{x:12,y:yy+15,fill:c.ink,'font-size':13,'font-weight':700},lane);text.textContent=tr('orgNames.'+r.id);let name=svg('text',{x:12,y:yy+33,fill:c.muted,'font-size':11},lane);name.textContent=tr('roleNames.'+r.id);svg('rect',{x:left,y:yy-2,width:right-left,height:43,fill:i%2?'transparent':'#5c83b7',opacity:.035,'rx':3},lane);
      const group=svg('g',{'class':'timeline-bar','role':'button','tabindex':'0','aria-label':tr('orgNames.'+r.id)+' — '+dateLabel(r.start,r.end),'data-id':r.id},lane);svg('rect',{x:x1,y:yy+4,width:Math.max(7,x2-x1),height:25,rx:5,fill:color,opacity:state.roleSelected===r.id?1:.82,stroke:state.roleSelected===r.id?'#f0bd83':'none','stroke-width':3},group);
      if(!r.end){svg('circle',{cx:x2,cy:yy+16.5,r:5,fill:'#edf4ff',stroke:color,'stroke-width':2},group);}const label=svg('text',{x:Math.min(right-60,x1+9),y:yy+21,'font-size':10,fill:'#142139','font-weight':800},group);label.textContent=r.start.slice(0,4);group.addEventListener('click',()=>{state.roleSelected=r.id;renderTimeline();});group.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();state.roleSelected=r.id;renderTimeline();$('#timelineSvg .timeline-bar[data-id="'+r.id+'"]').focus({preventScroll:true});}});
    });updateTimelineDetail();}
  function updateTimelineDetail(){const r=roles.find(x=>x.id===state.roleSelected)||roles[0],container=$('#timelineDetail');container.replaceChildren();const meta=elt('p','detail-meta',tr('timeline.selected')+' · '+dateLabel(r.start,r.end));const h=elt('h4','',tr('roleNames.'+r.id)+' · '+tr('orgNames.'+r.id));const p=elt('p','',tr('roleDetails.'+r.id));container.append(meta,h,p);}
  function renderMatrix(){const root=$('#matrixSvg');root.replaceChildren();const c=colors();const width=1120,head=103,left=299,rowH=51,colW=130,cellGap=9,height=head+roles.length*rowH+36;root.setAttribute('width',width);root.setAttribute('height',height);root.setAttribute('viewBox',`0 0 ${width} ${height}`);
    let x,y;if(window.d3?.scaleBand){x=window.d3.scaleBand().domain(domains).range([left,left+domains.length*colW]).paddingInner(.07);y=window.d3.scaleBand().domain(roles.map(r=>r.id)).range([head,head+roles.length*rowH]).paddingInner(.11);}else{x=d=>left+domains.indexOf(d)*colW+3;x.bandwidth=()=>colW-7;y=id=>head+roles.findIndex(r=>r.id===id)*rowH+3;y.bandwidth=()=>rowH-6;}
    domains.forEach(d=>{const tx=x(d)+x.bandwidth()/2;const t=svg('text',{x:tx,y:60,'font-size':11,'font-weight':700,'text-anchor':'middle',fill:c.muted},root);const parts=tr('matrixDomains.'+d).split(' ');if(parts.length>2){parts.slice(0,2).forEach((str,idx)=>{const sp=svg('tspan',{x:tx,dy:idx?'14':'0'},t);sp.textContent=str;});}else{t.textContent=tr('matrixDomains.'+d);}});
    roles.forEach((r,i)=>{const cy=y(r.id);const nm=svg('text',{x:13,y:cy+17,'font-size':13,'font-weight':700,fill:c.ink},root);nm.textContent=tr('orgNames.'+r.id);const sub=svg('text',{x:13,y:cy+32,'font-size':10,fill:c.muted},root);sub.textContent=tr('roleNames.'+r.id);
      domains.forEach(d=>{const yes=r.skills.includes(d),sel=state.matrixSelected===(r.id+'-'+d),xx=x(d);const g=svg('g',{'class':'matrix-cell','role':yes?'button':'img','tabindex':yes?'0':'-1','aria-label':tr('orgNames.'+r.id)+' / '+tr('matrixDomains.'+d)+(yes?' - '+tr('matrixEvidence.'+r.id+'-'+d):'')},root);const rect=svg('rect',{x:xx,y:cy,width:x.bandwidth(),height:y.bandwidth(),rx:5,fill:yes?'#5079b2':c.line,opacity:yes?(sel?1:.89):.21,stroke:sel?'#d4b28c':'none','stroke-width':sel?3:0},g);if(yes){svg('circle',{cx:xx+x.bandwidth()/2,cy:cy+y.bandwidth()/2,r:4,fill:'#f4f7ff'},g);g.addEventListener('click',()=>{state.matrixSelected=r.id+'-'+d;renderMatrix();});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();state.matrixSelected=r.id+'-'+d;renderMatrix();}});if(window.d3?.select){window.d3.select(g).on('mouseover',()=>window.d3.select(rect).transition().duration(160).attr('opacity',1)).on('mouseout',()=>window.d3.select(rect).transition().duration(160).attr('opacity',sel?1:.89));}}});
    });updateMatrixDetail();}
  function updateMatrixDetail(){const holder=$('#matrixDetail');holder.replaceChildren();if(!state.matrixSelected){holder.append(elt('p','',tr('matrix.choose')));return;}const [role,domain]=state.matrixSelected.split('-');const ev=tr('matrixEvidence.'+state.matrixSelected);holder.append(elt('p','detail-meta',tr('matrix.evidence')),elt('h4','',tr('orgNames.'+role)+' / '+tr('matrixDomains.'+domain)),elt('p','',ev));}
  function showChart(which){state.chart=which;$$('.chart-tab').forEach(b=>{const a=b.dataset.chart===which;b.classList.toggle('active',a);b.setAttribute('aria-selected',String(a));});$$('.chart-panel').forEach(p=>p.classList.toggle('hidden',p.id!=='panel-'+which));if(which==='network')renderNetwork();else if(which==='timeline')renderTimeline();else renderMatrix();}
  function renderAllCharts(){showChart(state.chart);}
  function setTheme(mode){state.theme=mode;document.documentElement.dataset.theme=mode;$('#themeToggle').setAttribute('aria-pressed',String(mode==='dark'));$('#themeToggle').title=mode==='dark'?'Light / Claro':'Dark / Oscuro';renderAllCharts();}
  function setupNav(){const h=$('#siteHeader'),pg=$('#scrollProgress'),navs=$$('#mainNav a');let scheduled=false;const onScroll=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;pg.style.width=(max>0?100*scrollY/max:0)+'%';h.classList.toggle('scrolled',scrollY>30);scheduled=false;});};window.addEventListener('scroll',onScroll,{passive:true});onScroll();const obs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){navs.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}}},{rootMargin:'-30% 0px -62% 0px',threshold:0});$$('main section[id]').forEach(s=>obs.observe(s));const btn=$('#menuToggle');btn.addEventListener('click',()=>{const isOpen=$('#mainNav').classList.toggle('open');btn.setAttribute('aria-expanded',String(isOpen));btn.setAttribute('aria-label',isOpen?(state.lang==='es'?'Cerrar menú':'Close menu'):(state.lang==='es'?'Abrir menú':'Open menu'));});navs.forEach(a=>a.addEventListener('click',()=>{$('#mainNav').classList.remove('open');btn.setAttribute('aria-expanded','false');}));}
  function setupListeners(){
    $$('.country-marker').forEach(button=>button.addEventListener('click',()=>selectCountry(button.dataset.country)));
    $$('[data-map-view]').forEach(button=>button.addEventListener('click',()=>{
      const view=button.dataset.mapView;
      setMapView(view);
      if(selectedCountry&&view!=='world'&&countries[selectedCountry].region!==view)selectCountry(null);
    }));
    $$('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));$('#themeToggle').addEventListener('click',()=>setTheme(state.theme==='light'?'dark':'light'));$$('.chart-tab').forEach(b=>b.addEventListener('click',()=>showChart(b.dataset.chart)));$$('#timelineFilters button').forEach(b=>b.addEventListener('click',()=>applyTimelineFilter(b)));$('#resetGraph').addEventListener('click',()=>{selectNetwork('decisions');});$('#closeModal').addEventListener('click',closeModal);$('#modalBackdrop').addEventListener('click',e=>{if(e.target===$('#modalBackdrop'))closeModal();});window.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.modalOpen)closeModal();if(e.key==='Tab'&&state.modalOpen){const btn=$('#closeModal');if(!e.shiftKey&&document.activeElement===$('.sample-last')){e.preventDefault();btn.focus();}else if(e.shiftKey&&(document.activeElement===$('#caseModal')||document.activeElement===btn)){e.preventDefault();($('#caseModal').querySelector('.sample-last')||btn).focus();}}});
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){const light=$('#cursorLight');window.addEventListener('pointermove',e=>{light.style.transform=`translate(${e.clientX-230}px,${e.clientY-230}px)`;},{passive:true});}
    const mq=matchMedia('(prefers-color-scheme: dark)');if(mq.matches)state.theme='dark';document.documentElement.dataset.theme=state.theme;mq.addEventListener?.('change',e=>{if(!state.themeManuallySet)setTheme(e.matches?'dark':'light')});$('#themeToggle').addEventListener('click',()=>{state.themeManuallySet=true;});
    reducedMotion.addEventListener?.('change',event=>{
      if(!event.matches)return;
      document.getAnimations().filter(animation=>animation.id==='portfolio-motion').forEach(animation=>animation.cancel());
      $$('.connection-trace').forEach(path=>path.remove());
    });
    compactNetwork.addEventListener('change',()=>{if(state.chart==='network')renderNetwork();});
    window.addEventListener('load',()=>{if(window.d3?.linkHorizontal&&!state.d3Ready){state.d3Ready=true;renderAllCharts();}});
  }
  function init(){setText($('#copyrightYear'),'2026');updateText();setupListeners();setupNav();renderInternational();renderCareer();renderCases();renderEducation();renderAllCharts();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
