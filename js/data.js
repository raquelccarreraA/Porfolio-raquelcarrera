// Todo el contenido del CV vive aquí. Edita este archivo y la web se actualiza sola.
// Los textos traducibles llevan sus tres versiones: { gl: "...", es: "...", en: "..." }.
// Lo que no cambia según el idioma (nombres, enlaces, tecnologías) va como texto normal.
const CV = {
  name: "Raquel Comesaña Carrera",

  role: {
    gl: "Desenvolvedora Full Stack · Java · Spring Boot · React",
    es: "Desarrolladora Full Stack · Java · Spring Boot · React",
    en: "Full Stack Developer · Java · Spring Boot · React"
  },

  location: { gl: "A Coruña, Galicia", es: "A Coruña, Galicia", en: "A Coruña, Galicia, Spain" },

  summary: {
    gl: "Constrúo aplicacións web completas con Java e Spring Boot no backend e React na interface. Creadora de toVeriAI, un produto con IA en produción. Agora especialízome en IA e Big Data: axentes, sistemas RAG e datos distribuídos.",
    es: "Construyo aplicaciones web completas con Java y Spring Boot en el backend y React en la interfaz. Creadora de toVeriAI, un producto con IA en producción. Ahora me especializo en IA y Big Data: agentes, sistemas RAG y datos distribuidos.",
    en: "I build complete web applications with Java and Spring Boot on the back end and React on the front end. Creator of toVeriAI, an AI product in production. Currently specializing in AI and Big Data: agents, RAG systems and distributed data."
  },

  // Etiqueta de disponibilidad del hero.
  availability: {
    gl: "Dispoñible · Incorporación inmediata",
    es: "Disponible · Incorporación inmediata",
    en: "Available · Can start immediately"
  },

  links: {
    email: "raquel.ccarrera@gmail.com",
    linkedin: "https://www.linkedin.com/in/raquel-comesa%C3%B1a-carrera-1646ba195",
    github: "https://github.com/raquelccarreraA",
    cv: ""  // ruta a un PDF, p. ej. "assets/CV.pdf"; vacío = sin botón
  },

  contact: {
    gl: "Se cres que o meu perfil encaixa no teu equipo, encantarame coñecerte. Escríbeme e falámolo.",
    es: "Si crees que mi perfil encaja en tu equipo, me encantará conocerte. Escríbeme y lo hablamos.",
    en: "If you think my profile fits your team, I'd love to meet you. Drop me a line and let's talk."
  },

  // Contacto: la tarjeta muestra el correo con un botón para copiarlo.
  contactWays: [
    {
      type: "oferta",
      icon: "briefcase",
      title: { gl: "Teño unha oferta para ti", es: "Tengo una oferta para ti", en: "I have a job for you" },
      text: {
        gl: "Cóntame o posto e respóndoche canto antes.",
        es: "Cuéntame el puesto y te respondo lo antes posible.",
        en: "Tell me about the role and I'll get back to you as soon as possible."
      }
    }
  ],

  // Colaboraciones: tarjeta en la columna lateral de la portada.
  collab: {
    name: "Galivelop",
    logo: "assets/galivelop/logo.svg",
    url: "https://zeldris.github.io/Portal-Galivelop/",
    kind: {
      gl: "Obradoiro independente de software · Galicia",
      es: "Taller independiente de software · Galicia",
      en: "Independent software workshop · Galicia"
    },
    tag: { gl: "Colaboradora", es: "Colaboradora", en: "Collaborator" },
    text: {
      gl: "Formo parte deste obradoiro, onde se constrúen proxectos ambiciosos de forma colaborativa. Alí tamén se presenta toVeriAI.",
      es: "Formo parte de este taller, donde se construyen proyectos ambiciosos de forma colaborativa. Allí también se presenta toVeriAI.",
      en: "I'm part of this workshop, where ambitious projects are built collaboratively. toVeriAI is also featured there."
    }
  },

  // Sobre mí: el primer párrafo se muestra destacado.
  about: {
    gl: [
      "Son desenvolvedora full stack con base en Java: constrúo backends con Spring Boot e Spring Security e conécteos con interfaces en React. En Seidor traballei en todas as capas dunha migración á web, e levei un produto propio con IA, toVeriAI, desde a idea ata a produción.",
      "En ArgaQuest, primeiro premio de Innovación Educativa da Xunta, fun Project Manager e desenvolvedora frontend. Agora especialízome en IA e Big Data, e da miña formación en Educación Social vénme coidar a comunicación co equipo."
    ],
    es: [
      "Soy desarrolladora full stack con base en Java: construyo backends con Spring Boot y Spring Security y los conecto con interfaces en React. En Seidor trabajé en todas las capas de una migración a la web, y he llevado un producto propio con IA, toVeriAI, desde la idea hasta producción.",
      "En ArgaQuest, primer premio de Innovación Educativa de la Xunta, fui Project Manager y desarrolladora frontend. Ahora me especializo en IA y Big Data, y de mi formación en Educación Social me viene cuidar la comunicación con el equipo."
    ],
    en: [
      "I'm a full stack developer with a Java foundation: I build back ends with Spring Boot and Spring Security and connect them to React interfaces. At Seidor I worked across every layer of a migration to the web, and I took my own AI product, toVeriAI, from idea to production.",
      "On ArgaQuest, winner of the Xunta de Galicia's first prize for Educational Innovation, I was Project Manager and front-end developer. I'm now specializing in AI and Big Data, and my background in Social Education is where my care for team communication comes from."
    ]
  },

  // Presentación completa (presentacion/): se enlaza desde «Sobre mí».
  presentation: {
    intro: [
      {
        gl: "Desenvolvedora Full Stack (Java · Spring Boot · React) con experiencia na modernización de aplicacións de xestión en Seidor e formación sólida en Desenvolvemento de Aplicacións Web (DAW). Na actualidade amplío coñecementos cunha especialización en Intelixencia Artificial e Big Data.",
        es: "Desarrolladora Full Stack (Java · Spring Boot · React) con experiencia en la modernización de aplicaciones de gestión en Seidor y formación sólida en Desarrollo de Aplicaciones Web (DAW). Actualmente amplío conocimientos con una especialización en Inteligencia Artificial y Big Data.",
        en: "Full Stack Developer (Java · Spring Boot · React) with experience modernizing business applications at Seidor and a solid background in Web Application Development. I'm currently expanding my skills with a specialization in Artificial Intelligence and Big Data."
      },
      {
        gl: "O meu perfil combina o desenvolvemento web moderno coa comprensión de sistemas herdados e arquitecturas complexas:",
        es: "Mi perfil combina el desarrollo web moderno con la comprensión de sistemas heredados y arquitecturas complejas:",
        en: "My profile combines modern web development with an understanding of legacy systems and complex architectures:"
      }
    ],
    points: [
      {
        title: { gl: "Backend e modernización", es: "Backend y modernización", en: "Backend and modernization" },
        text: {
          gl: "Desenvolvemento con Java, Spring Boot, Spring Security/JWT, APIs REST e probas con JUnit e Mockito. En Seidor traballei sobre IBM i (AS/400) con RPG FREE e SQL embebido, en tarefas de mantemento, migración e exposición de datos mediante servizos REST.",
          es: "Desarrollo con Java, Spring Boot, Spring Security/JWT, APIs REST y pruebas con JUnit y Mockito. En Seidor trabajé sobre IBM i (AS/400) con RPG FREE y SQL embebido, en tareas de mantenimiento, migración y exposición de datos mediante servicios REST.",
          en: "Development with Java, Spring Boot, Spring Security/JWT, REST APIs and testing with JUnit and Mockito. At Seidor I worked on IBM i (AS/400) with RPG FREE and embedded SQL, on maintenance, migration and exposing data through REST services."
        }
      },
      {
        title: { gl: "Frontend e proxectos propios", es: "Frontend y proyectos propios", en: "Front end and own projects" },
        text: {
          gl: "Desenvolvemento con React, incluída a modernización de interfaces green-screen a aplicacións web. Construín toVeriAI, unha plataforma en produción que avalía a credibilidade de novas con IA multimodal, e ArgaQuest, unha plataforma educativa desenvolvida en equipo e gañadora do primeiro premio de Innovación Educativa da Xunta (Plan Proxecta), asumindo o ciclo de vida completo das aplicacións, do deseño ao despregamento.",
          es: "Desarrollo con React, incluida la modernización de interfaces green-screen a aplicaciones web. He construido toVeriAI, una plataforma en producción que evalúa la credibilidad de noticias con IA multimodal, y ArgaQuest, una plataforma educativa desarrollada en equipo y ganadora del primer premio de Innovación Educativa de la Xunta (Plan Proxecta), asumiendo el ciclo de vida completo de las aplicaciones, del diseño al despliegue.",
          en: "Development with React, including modernizing green-screen interfaces into web applications. I built toVeriAI, a live platform that assesses news credibility with multimodal AI, and ArgaQuest, an educational platform built as a team that won the Xunta de Galicia's first prize for Educational Innovation (Plan Proxecta), owning the full application lifecycle, from design to deployment."
        }
      },
      {
        title: { gl: "Bases de datos e ferramentas", es: "Bases de datos y herramientas", en: "Databases and tools" },
        text: {
          gl: "MySQL, SQL, Docker, Git/GitHub e metodoloxías áxiles (Scrum).",
          es: "MySQL, SQL, Docker, Git/GitHub y metodologías ágiles (Scrum).",
          en: "MySQL, SQL, Docker, Git/GitHub and agile methodologies (Scrum)."
        }
      }
    ],
    closing: {
      gl: "O meu grao en Educación Social achégame comunicación, empatía, resolución de conflitos e un alto sentido da responsabilidade no traballo en equipo.",
      es: "Mi grado en Educación Social me aporta comunicación, empatía, resolución de conflictos y un alto sentido de la responsabilidad en el trabajo en equipo.",
      en: "My degree in Social Education gives me communication skills, empathy, conflict resolution and a strong sense of responsibility in teamwork."
    }
  },

  // Cifras destacadas bajo el saludo de la portada.
  highlights: [
    {
      value: "9",
      label: { gl: "meses como full stack en Seidor", es: "meses como full stack en Seidor", en: "months as a full stack developer at Seidor" }
    },
    { value: "5", label: { gl: "LLMs orquestados en toVeriAI", es: "LLMs orquestados en toVeriAI", en: "LLMs orchestrated in toVeriAI" } },
    { value: "1.º", label: { gl: "premio de Innovación Educativa", es: "premio de Innovación Educativa", en: "prize for Educational Innovation" } }
  ],

  // Proyectos: la tarjeta de la portada usa name, kind, badge, summary, cover y tags;
  // la página del proyecto (proyectos/<slug>/) usa además figures, gallery y sections.
  // Una sección con draft: true y ask solo se ve con ?borrador=1 (hueco pendiente de completar).
  projects: [
    {
      slug: "toveriai",
      name: "toVeriAI",
      icon: "assets/projects/toveriai/icono.png",
      colors: ["#1f3a66", "#5b7fb8"],
      kind: { gl: "Proxecto propio · IA", es: "Proyecto propio · IA", en: "Own project · AI" },
      badge: { gl: "● En produción", es: "● En producción", en: "● Live" },
      status: { gl: "En produción", es: "En producción", en: "Live" },
      phase: { gl: "Premium e VeriAI en beta", es: "Premium y VeriAI en beta", en: "Premium and VeriAI in beta" },
      tagline: {
        gl: "A verdade non é binaria: un índice que explica canto te podes fiar dunha nova.",
        es: "La verdad no es binaria: un índice que explica cuánto puedes fiarte de una noticia.",
        en: "Truth isn’t binary: a score that explains how far you can trust a news story."
      },
      summary: {
        gl: "Unha plataforma web que analiza novas, ligazóns e capturas con IA e devolve o IMI, un índice de credibilidade de 0 a 100 que sinala que falla e onde.",
        es: "Una plataforma web que analiza noticias, enlaces y capturas con IA y devuelve el IMI, un índice de credibilidad de 0 a 100 que señala qué falla y dónde.",
        en: "A web platform that analyses news, links and screenshots with AI and returns the IMI, a 0–100 credibility score that shows what is wrong and where."
      },
      cover: {
        src: "assets/projects/toveriai/resultado.webp",
        mini: "assets/projects/toveriai/resultado-mini.webp",
        alt: {
          gl: "Resultado dunha análise en toVeriAI: índice IMI e fragmentos marcados no texto",
          es: "Resultado de un análisis en toVeriAI: índice IMI y fragmentos marcados en el texto",
          en: "A toVeriAI analysis result: IMI score and highlighted fragments in the text"
        }
      },
      // Mi papel, en una línea: se muestra en la tarjeta de la portada.
      myRole: { gl: "Full stack, da idea á produción", es: "Full stack, de la idea a producción", en: "Full stack, from idea to production" },
      url: "https://www.toveriai.com",
      // Página de presentación del proyecto (GitHub Pages del repo ToVeriAI); el código es privado.
      overview: "https://raquelccarreraa.github.io/ToVeriAI/index.html",
      // Nota bajo los botones de la cabecera del proyecto.
      partner: {
        url: "https://zeldris.github.io/Portal-Galivelop/proyectos/toveriai/",
        text: {
          gl: "toVeriAI tamén se presenta en Galivelop, o obradoiro independente de software co que colaboro.",
          es: "toVeriAI también se presenta en Galivelop, el taller independiente de software con el que colaboro.",
          en: "toVeriAI is also featured on Galivelop, the independent software workshop I collaborate with."
        },
        link: { gl: "Velo en Galivelop", es: "Verlo en Galivelop", en: "See it on Galivelop" }
      },
      tags: ["Java", "Spring Boot", "React", "MySQL", "LLMs", "Ollama"],
      figures: [
        { value: "0–100", label: { gl: "índice IMI", es: "índice IMI", en: "IMI score" } },
        { value: "9", label: { gl: "dimensións de análise", es: "dimensiones de análisis", en: "analysis dimensions" } },
        { value: "3", label: { gl: "modos: texto, ligazón ou captura", es: "modos: texto, enlace o captura", en: "modes: text, link or screenshot" } },
        { value: "5", label: { gl: "provedores de IA en rotación", es: "proveedores de IA en rotación", en: "AI providers in rotation" } },
        { value: "5", label: { gl: "idiomas", es: "idiomas", en: "languages" } },
        { value: "v2", label: { gl: "de VeriAI, o meu modelo propio", es: "de VeriAI, mi modelo propio", en: "of VeriAI, my own model" } }
      ],
      gallery: [
        {
          src: "assets/projects/toveriai/resultado.webp",
          mini: "assets/projects/toveriai/resultado-mini.webp",
          alt: {
            gl: "Resultado dunha análise (datos de exemplo): índice IMI, fragmentos marcados no texto e detalle por dimensión",
            es: "Resultado de un análisis (datos de ejemplo): índice IMI, fragmentos marcados en el texto y detalle por dimensión",
            en: "Analysis result (sample data): IMI score, highlighted fragments in the text and per-dimension breakdown"
          }
        },
        {
          src: "assets/projects/toveriai/analizar.webp",
          mini: "assets/projects/toveriai/analizar-mini.webp",
          alt: {
            gl: "Pantalla de análise: texto, URL ou imaxe",
            es: "Pantalla de análisis: texto, URL o imagen",
            en: "Analysis screen: text, URL or image"
          }
        },
        {
          src: "assets/projects/toveriai/movil.webp",
          mini: "assets/projects/toveriai/movil-mini.webp",
          alt: {
            gl: "toVeriAI no móbil: inicio e resultado dunha análise",
            es: "toVeriAI en el móvil: inicio y resultado de un análisis",
            en: "toVeriAI on mobile: home and an analysis result"
          }
        },
        {
          src: "assets/projects/toveriai/dimensiones.webp",
          mini: "assets/projects/toveriai/dimensiones-mini.webp",
          alt: {
            gl: "As dimensións de credibilidade do índice IMI",
            es: "Las dimensiones de credibilidad del índice IMI",
            en: "The credibility dimensions behind the IMI score"
          }
        },
        {
          src: "assets/projects/toveriai/veriai.webp",
          mini: "assets/projects/toveriai/veriai-mini.webp",
          alt: { gl: "VeriAI, o modelo propio da plataforma", es: "VeriAI, el modelo propio de la plataforma", en: "VeriAI, the platform's own model" }
        }
      ],
      sections: [
        {
          id: "about",
          paragraphs: [
            {
              gl: "A desinformación non sempre é unha mentira evidente: moitas veces é unha cifra sen fonte, un ton alarmista ou unha cita de expertos que ninguén identifica. Etiquetar unha nova como «verdadeira» ou «falsa» quédase curto e, a miúdo, xera máis desconfianza.",
              es: "La desinformación no siempre es una mentira evidente: muchas veces es una cifra sin fuente, un tono alarmista o una cita de expertos que nadie identifica. Etiquetar una noticia como «verdadera» o «falsa» se queda corto y, a menudo, genera más desconfianza.",
              en: "Disinformation is not always an obvious lie: often it is a figure with no source, an alarmist tone or a quote from experts nobody identifies. Labelling a story “true” or “false” falls short and often breeds more distrust."
            },
            {
              gl: "toVeriAI analiza o texto en sete dimensións de contido, e en dúas máis sobre o medio cando se analiza unha ligazón, e combínaas no IMI (Índice de Métricas Interpretativas). Marca sobre o propio texto os fragmentos problemáticos e pecha cun resumo que explica o resultado. A metodoloxía parte de NewsGuard e complétase con criterios de IFCN e The Trust Project.",
              es: "toVeriAI analiza el texto en siete dimensiones de contenido, y en dos más sobre el medio cuando se analiza un enlace, y las combina en el IMI (Índice de Métricas Interpretativas). Marca sobre el propio texto los fragmentos problemáticos y cierra con un resumen que explica el resultado. La metodología parte de NewsGuard y se completa con criterios de IFCN y The Trust Project.",
              en: "toVeriAI analyses the text across seven content dimensions, plus two about the outlet when a link is analysed, and combines them into the IMI (Interpretive Metrics Index). It highlights problematic fragments in the text itself and ends with a summary that explains the result. The methodology builds on NewsGuard and is completed with IFCN and The Trust Project criteria."
            },
            {
              gl: "toVeriAI está en produción en toveriai.com: cinco idiomas, uso gratuíto sen conta, contas con historial e estatísticas, e un plan Premium en beta. En paralelo adéstrase VeriAI, un modelo propio que aprende das análises da plataforma.",
              es: "toVeriAI está en producción en toveriai.com: cinco idiomas, uso gratuito sin cuenta, cuentas con historial y estadísticas, y un plan Premium en beta. En paralelo se entrena VeriAI, un modelo propio que aprende de los análisis de la plataforma.",
              en: "toVeriAI is live at toveriai.com: five languages, free use without an account, accounts with history and statistics, and a Premium plan in beta. Alongside it, VeriAI is being trained: an in-house model that learns from the platform's analyses."
            }
          ]
        },
        {
          id: "role",
          list: [
            {
              gl: "Idea, deseño do produto e da metodoloxía do índice IMI.",
              es: "Idea, diseño del producto y de la metodología del índice IMI.",
              en: "Idea and design of the product and of the IMI scoring methodology."
            },
            {
              gl: "Desenvolvemento full stack: API REST en Spring Boot con seguridade JWT e frontend en React.",
              es: "Desarrollo full stack: API REST en Spring Boot con seguridad JWT y frontend en React.",
              en: "Full stack development: Spring Boot REST API with JWT security and a React front end."
            },
            {
              gl: "Integración dos cinco provedores de IA, enxeñaría de prompts e adestramento de VeriAI.",
              es: "Integración de los cinco proveedores de IA, ingeniería de prompts y entrenamiento de VeriAI.",
              en: "Integration of the five AI providers, prompt engineering and VeriAI training."
            },
            {
              gl: "Despregamento e mantemento en produción: Vercel, Render con Docker e MySQL.",
              es: "Despliegue y mantenimiento en producción: Vercel, Render con Docker y MySQL.",
              en: "Deployment and production upkeep: Vercel, Render with Docker and MySQL."
            }
          ]
        },
        {
          id: "features",
          features: [
            {
              icon: "gauge",
              title: { gl: "Índice IMI de 0 a 100", es: "Índice IMI de 0 a 100", en: "IMI score from 0 to 100" },
              text: {
                gl: "Parte de 100 e desconta por cada alerta segundo o peso da súa dimensión. Por riba de 70, credibilidade alta; por baixo de 40, baixa.",
                es: "Parte de 100 y descuenta por cada alerta según el peso de su dimensión. Por encima de 70, credibilidad alta; por debajo de 40, baja.",
                en: "It starts at 100 and deducts for each alert according to its dimension’s weight. Above 70, high credibility; below 40, low."
              }
            },
            {
              icon: "highlighter",
              title: { gl: "Fragmentos sinalados", es: "Fragmentos señalados", en: "Highlighted fragments" },
              text: {
                gl: "Cada alerta márcase sobre o propio texto, coa súa categoría, para ver exactamente onde está o problema.",
                es: "Cada alerta se marca sobre el propio texto, con su categoría, para ver exactamente dónde está el problema.",
                en: "Every alert is marked in the text itself, with its category, so you can see exactly where the problem is."
              }
            },
            {
              icon: "image",
              title: { gl: "Texto, ligazón ou captura", es: "Texto, enlace o captura", en: "Text, link or screenshot" },
              text: {
                gl: "Cunha ligazón, tamén revisa o sitio do medio para avaliar a súa transparencia e a autoría. As capturas serven para redes sociais.",
                es: "Con un enlace, también revisa el sitio del medio para evaluar su transparencia y la autoría. Las capturas sirven para redes sociales.",
                en: "With a link it also checks the outlet’s website to assess its transparency and authorship. Screenshots work for social media."
              }
            },
            {
              icon: "languages",
              title: { gl: "Cinco idiomas", es: "Cinco idiomas", en: "Five languages" },
              text: {
                gl: "Castelán, galego, catalán, éuscaro e inglés, tanto na interface como nas análises.",
                es: "Castellano, gallego, catalán, euskera e inglés, tanto en la interfaz como en los análisis.",
                en: "Spanish, Galician, Catalan, Basque and English, in both the interface and the analyses."
              }
            },
            {
              icon: "chart",
              title: { gl: "Comunidade e seguimento de medios", es: "Comunidad y seguimiento de medios", en: "Community and outlet tracking" },
              text: {
                gl: "Feed público revisado con votos por dimensión, ranking de medios e aviso se a fiabilidade media dun medio que segues cambia.",
                es: "Feed público revisado con votos por dimensión, ranking de medios y aviso si la fiabilidad media de un medio que sigues cambia.",
                en: "A moderated public feed with per-dimension votes, an outlet ranking and alerts when the average reliability of an outlet you follow changes."
              }
            },
            {
              icon: "cpu",
              title: { gl: "VeriAI, modelo propio", es: "VeriAI, modelo propio", en: "VeriAI, an in-house model" },
              text: {
                gl: "Un modelo local que se adestra coas análises da plataforma: cada 6.000 análises sae unha versión nova. Vai pola v2 (Qwen 2.5 7B).",
                es: "Un modelo local que se entrena con los análisis de la plataforma: cada 6.000 análisis sale una versión nueva. Va por la v2 (Qwen 2.5 7B).",
                en: "A local model trained on the platform's analyses: a new version every 6,000 analyses. Now on v2 (Qwen 2.5 7B)."
              }
            }
          ]
        },
        {
          id: "steps",
          steps: [
            {
              title: { gl: "Envías o contido", es: "Envías el contenido", en: "You submit the content" },
              text: {
                gl: "Texto, ligazón ou capturas. Un filtro previo descarta o que non se pode analizar, como textos demasiado curtos.",
                es: "Texto, enlace o capturas. Un filtro previo descarta lo que no se puede analizar, como textos demasiado cortos.",
                en: "Text, a link or screenshots. A first filter discards what cannot be analysed, such as texts that are too short."
              }
            },
            {
              title: { gl: "A IA identifica o tipo de texto", es: "La IA identifica el tipo de texto", en: "The AI identifies the type of text" },
              text: {
                gl: "Nova, comunicado oficial, publicación en redes ou contido sen autoría: as regras cambian segundo o caso.",
                es: "Noticia, comunicado oficial, publicación en redes o contenido sin autoría: las reglas cambian según el caso.",
                en: "News story, official statement, social media post or unsigned content: the rules change for each case."
              }
            },
            {
              title: { gl: "Analiza cada dimensión", es: "Analiza cada dimensión", en: "It analyses each dimension" },
              text: {
                gl: "Ata nove, cada unha coas súas alertas e os fragmentos concretos que as provocan.",
                es: "Hasta nueve, cada una con sus alertas y los fragmentos concretos que las provocan.",
                en: "Up to nine, each with its alerts and the specific fragments that trigger them."
              }
            },
            {
              title: { gl: "Calcula o IMI e explícao", es: "Calcula el IMI y lo explica", en: "It calculates and explains the IMI" },
              text: {
                gl: "Devolve a puntuación de 0 a 100, o detalle por dimensión e un resumo que guía a lectura crítica.",
                es: "Devuelve la puntuación de 0 a 100, el detalle por dimensión y un resumen que guía la lectura crítica.",
                en: "It returns the 0–100 score, the per-dimension breakdown and a summary that guides critical reading."
              }
            }
          ]
        },
        {
          id: "dimensions",
          title: { gl: "As dimensións do IMI", es: "Las dimensiones del IMI", en: "The IMI dimensions" },
          intro: {
            gl: "Os pesos parten do marco de NewsGuard, completado con IFCN e The Trust Project. Con texto ou capturas úsanse as sete dimensións de contido; cunha ligazón súmanse dúas de transparencia, que pesan un 15 % do total.",
            es: "Los pesos parten del marco de NewsGuard, completado con IFCN y The Trust Project. Con texto o capturas se usan las siete dimensiones de contenido; con un enlace se suman dos de transparencia, que pesan un 15 % del total.",
            en: "The weights build on the NewsGuard framework, completed with IFCN and The Trust Project. Text and screenshots use the seven content dimensions; a link adds two transparency dimensions worth 15% of the total."
          },
          items: [
            {
              name: { gl: "Verificación factual", es: "Verificación factual", en: "Factual verification" },
              value: "26 %",
              text: {
                gl: "Se hai afirmacións falsas, inverificables ou enganosas. Escribir ben non equivale a ser veraz.",
                es: "Si hay afirmaciones falsas, inverificables o engañosas. Escribir bien no equivale a ser veraz.",
                en: "Whether there are false, unverifiable or misleading claims. Writing well is not the same as being truthful."
              }
            },
            {
              name: { gl: "Consistencia interna", es: "Consistencia interna", en: "Internal consistency" },
              value: "24 %",
              text: {
                gl: "Contradicións, saltos lóxicos ou un titular que non se corresponde co corpo.",
                es: "Contradicciones, saltos lógicos o un titular que no se corresponde con el cuerpo.",
                en: "Contradictions, logical leaps or a headline that does not match the body."
              }
            },
            {
              name: { gl: "Fontes", es: "Fuentes", en: "Sources" },
              value: "15 %",
              text: {
                gl: "Trazabilidade: unha fonte con nome e cargo fronte a «segundo expertos» ou «fontes próximas».",
                es: "Trazabilidad: una fuente con nombre y cargo frente a «según expertos» o «fuentes cercanas».",
                en: "Traceability: a source with a name and position versus “experts say” or “sources close to”."
              }
            },
            {
              name: { gl: "Nesgo", es: "Sesgo", en: "Bias" },
              value: "12 %",
              text: {
                gl: "O encadre que dá o propio xornalista e as perspectivas que omite.",
                es: "El encuadre que da el propio periodista y las perspectivas que omite.",
                en: "The framing chosen by the journalist and the perspectives left out."
              }
            },
            {
              name: { gl: "Ton", es: "Tono", en: "Tone" },
              value: "12 %",
              text: {
                gl: "Se o texto informa ou persuade: alarmismo, catastrofismo ou procura de indignación.",
                es: "Si el texto informa o persuade: alarmismo, catastrofismo o búsqueda de indignación.",
                en: "Whether the text informs or persuades: alarmism, doom-mongering or outrage-seeking."
              }
            },
            {
              name: { gl: "Semántica", es: "Semántica", en: "Semantics" },
              value: "6 %",
              text: {
                gl: "Termos cargados, eufemismos ou hipérboles na voz do autor, non nas citas.",
                es: "Términos cargados, eufemismos o hipérboles en la voz del autor, no en las citas.",
                en: "Loaded terms, euphemisms or hyperbole in the author’s own voice, not in quotes."
              }
            },
            {
              name: { gl: "Cifras", es: "Cifras", en: "Figures" },
              value: "5 %",
              text: {
                gl: "Datos e estatísticas con fonte e contexto.",
                es: "Datos y estadísticas con fuente y contexto.",
                en: "Data and statistics with a source and context."
              }
            },
            {
              name: { gl: "Transparencia do medio", es: "Transparencia del medio", en: "Outlet transparency" },
              value: "URL",
              text: {
                gl: "Só con ligazón: se o medio di quen o posúe e como se financia.",
                es: "Solo con enlace: si el medio dice quién lo posee y cómo se financia.",
                en: "Link mode only: whether the outlet says who owns it and how it is funded."
              }
            },
            {
              name: { gl: "Autoría", es: "Autoría", en: "Authorship" },
              value: "URL",
              text: {
                gl: "Só con ligazón: se o artigo o asina unha persoa identificable.",
                es: "Solo con enlace: si el artículo lo firma una persona identificable.",
                en: "Link mode only: whether the article is signed by an identifiable person."
              }
            }
          ]
        },
        {
          id: "decisions",
          features: [
            {
              icon: "lightbulb",
              title: { gl: "Métricas, non veredictos", es: "Métricas, no veredictos", en: "Metrics, not verdicts" },
              text: {
                gl: "En vez de dicir se algo é verdade ou mentira, o índice explica que falla e onde, para que o lector saque as súas propias conclusións.",
                es: "En lugar de decir si algo es verdad o mentira, el índice explica qué falla y dónde, para que el lector saque sus propias conclusiones.",
                en: "Instead of declaring something true or false, the score explains what is wrong and where, so readers can draw their own conclusions."
              }
            },
            {
              icon: "lightbulb",
              title: { gl: "Rotación de provedores de IA", es: "Rotación de proveedores de IA", en: "Rotating AI providers" },
              text: {
                gl: "Cerebras, Gemini, Mistral, SambaNova e Cloudflare repártense as análises por quendas, con failover automático: se un falla ou esgota a súa cota, responde o seguinte.",
                es: "Cerebras, Gemini, Mistral, SambaNova y Cloudflare se reparten los análisis por turnos, con failover automático: si uno falla o agota su cuota, responde el siguiente.",
                en: "Cerebras, Gemini, Mistral, SambaNova and Cloudflare take turns on the analyses, with automatic failover: if one fails or runs out of quota, the next one answers."
              }
            },
            {
              icon: "lightbulb",
              title: {
                gl: "Un modelo propio que aprende da nube",
                es: "Un modelo propio que aprende de la nube",
                en: "An in-house model that learns from the cloud"
              },
              text: {
                gl: "Cada análise na nube gárdase nun dataset que exporto e uso para adestrar VeriAI en local. Pasará a produción cando iguale ou supere as APIs.",
                es: "Cada análisis en la nube se guarda en un dataset que exporto y uso para entrenar VeriAI en local. Pasará a producción cuando iguale o supere a las APIs.",
                en: "Every cloud analysis is stored in a dataset that I export and use to train VeriAI locally. It will go into production once it matches or beats the APIs."
              }
            },
            {
              icon: "lightbulb",
              title: { gl: "Provedores escollidos con datos", es: "Proveedores elegidos con datos", en: "Providers chosen with data" },
              text: {
                gl: "Groq formaba parte da rotación, pero en probas con novas falsas daba notas máis altas ca o resto, é dicir, detectaba peor. Saqueino da puntuación e só le o texto das imaxes.",
                es: "Groq formaba parte de la rotación, pero en pruebas con noticias falsas daba notas más altas que el resto, es decir, detectaba peor. Lo saqué de la puntuación y solo lee el texto de las imágenes.",
                en: "Groq used to be part of the rotation, but in tests with fake news it gave higher scores than the rest, meaning it detected worse. I took it out of scoring and it now only reads text from images."
              }
            },
            {
              icon: "lightbulb",
              title: {
                gl: "Non pagar dúas veces pola mesma análise",
                es: "No pagar dos veces por el mismo análisis",
                en: "Never paying twice for the same analysis"
              },
              text: {
                gl: "Antes de chamar á IA calcúlase unha pegada (SHA-256) do contido. Se xa se analizou, devólvese o resultado gardado e non se gasta cota; se o medio editou o artigo, vólvese analizar.",
                es: "Antes de llamar a la IA se calcula una huella (SHA-256) del contenido. Si ya se analizó, se devuelve el resultado guardado y no se gasta cupo; si el medio editó el artículo, se vuelve a analizar.",
                en: "Before calling the AI, a fingerprint (SHA-256) of the content is computed. If it was already analysed, the stored result is returned and no quota is spent; if the outlet edited the article, it is analysed again."
              }
            }
          ]
        },
        {
          id: "stack",
          stack: [
            {
              layer: { gl: "Interface", es: "Interfaz", en: "Frontend" },
              items: ["React 19", "Vite", "React Router", "Recharts", "UnoCSS", "i18n propio (5 idiomas)"]
            },
            {
              layer: { gl: "Servidor", es: "Servidor", en: "Backend" },
              items: ["Java 17", "Spring Boot 3.5", "Spring Security + JWT", "Spring Data JPA / Hibernate", "Maven", "JUnit"]
            },
            { layer: { gl: "Datos", es: "Datos", en: "Data" }, items: ["MySQL 8"] },
            {
              layer: { gl: "Intelixencia artificial", es: "Inteligencia artificial", en: "Artificial intelligence" },
              items: ["Cerebras", "Gemini", "Mistral", "SambaNova", "Cloudflare AI", "Groq Vision", "Ollama", "Qwen 2.5 7B"]
            },
            { layer: { gl: "Despregamento", es: "Despliegue", en: "Deployment" }, items: ["Docker", "Render (API)", "Vercel (web)", "Cloudflare"] },
            { layer: { gl: "Acceso", es: "Acceso", en: "Access" }, items: ["Email y contraseña", "Inicio de sesión con Google"] }
          ]
        },
        {
          id: "milestones",
          milestones: [
            {
              state: "done",
              name: { gl: "Primeira versión: análise de texto", es: "Primera versión: análisis de texto", en: "First version: text analysis" },
              detail: {
                gl: "Sete dimensións de contido combinadas no índice IMI de 0 a 100.",
                es: "Siete dimensiones de contenido combinadas en el índice IMI de 0 a 100.",
                en: "Seven content dimensions combined into the 0–100 IMI score."
              }
            },
            { state: "done", name: { gl: "Publicación en toveriai.com", es: "Publicación en toveriai.com", en: "Launch at toveriai.com" } },
            {
              state: "done",
              name: { gl: "Análise de URL e imaxes", es: "Análisis de URL e imágenes", en: "URL and image analysis" },
              detail: {
                gl: "Nove dimensións en modo URL e varias capturas por análise.",
                es: "Nueve dimensiones en modo URL y varias capturas por análisis.",
                en: "Nine dimensions in URL mode and multiple screenshots per analysis."
              }
            },
            {
              state: "done",
              name: { gl: "Contas, historial e feed público", es: "Cuentas, historial y feed público", en: "Accounts, history and public feed" }
            },
            {
              state: "progress",
              name: { gl: "Premium (beta)", es: "Premium (beta)", en: "Premium (beta)" },
              detail: {
                gl: "Análises ilimitadas, informes en PDF e tarxetas e selos para compartir.",
                es: "Análisis ilimitados, informes en PDF y tarjetas y sellos para compartir.",
                en: "Unlimited analyses, PDF reports and shareable cards and seals."
              }
            },
            {
              state: "progress",
              name: { gl: "VeriAI, modelo propio", es: "VeriAI, modelo propio", en: "VeriAI in-house model" },
              detail: {
                gl: "Versión 2 sobre Qwen 2.5 7B e unha variante sobre Qwen 3.5 7B en adestramento. Readéstrase cada 6.000 análises.",
                es: "Versión 2 sobre Qwen 2.5 7B y una variante sobre Qwen 3.5 7B en entrenamiento. Se reentrena cada 6.000 análisis.",
                en: "Version 2 on Qwen 2.5 7B, with a Qwen 3.5 7B variant in training. Retrained every 6,000 analyses."
              }
            }
          ]
        },
        {
          id: "learnings",
          list: [
            {
              gl: "Converter criterios xornalísticos en métricas que unha IA pode aplicar e unha persoa pode entender.",
              es: "Convertir criterios periodísticos en métricas que una IA puede aplicar y una persona puede entender.",
              en: "Turning journalistic criteria into metrics an AI can apply and a person can understand."
            },
            {
              gl: "Manter o servizo en pé alternando varios provedores de IA con control de cota.",
              es: "Mantener el servicio en pie alternando varios proveedores de IA con control de cuota.",
              en: "Keeping the service up by rotating several AI providers with quota control."
            },
            {
              gl: "Adestrar un modelo propio cun dataset xerado pola propia plataforma.",
              es: "Entrenar un modelo propio con un dataset generado por la propia plataforma.",
              en: "Training an in-house model on a dataset generated by the platform itself."
            },
            {
              gl: "Deseñar para cinco idiomas desde o principio, na interface e nas propias análises.",
              es: "Diseñar para cinco idiomas desde el principio, en la interfaz y en los propios análisis.",
              en: "Designing for five languages from day one, in the interface and in the analyses themselves."
            }
          ]
        }
      ]
    },
    {
      slug: "argaquest",
      name: "ArgaQuest",
      colors: ["#3b2f4a", "#8a6bb0"],
      kind: { gl: "Plan Proxecta · Xogo educativo", es: "Plan Proxecta · Juego educativo", en: "Plan Proxecta · Educational game" },
      badge: { gl: "🏆 Primeiro premio · Xunta de Galicia", es: "🏆 Primer premio · Xunta de Galicia", en: "🏆 First prize · Xunta de Galicia" },
      status: { gl: "Premiado", es: "Premiado", en: "Award" },
      phase: { gl: "Curso 2025-26", es: "Curso 2025-26", en: "2025-26 school year" },
      tagline: {
        gl: "Aprender vocabulario en galego xogando.",
        es: "Aprender vocabulario en gallego jugando.",
        en: "Learning Galician vocabulary by playing."
      },
      summary: {
        gl: "Xogo educativo en galego que combina a aprendizaxe de vocabulario con dinámicas de xogo. Primeiro premio de Innovación Educativa da Xunta de Galicia.",
        es: "Juego educativo en gallego que combina el aprendizaje de vocabulario con dinámicas de juego. Primer premio de Innovación Educativa de la Xunta de Galicia.",
        en: "Educational game in Galician that combines vocabulary learning with game mechanics. First Prize for Educational Innovation from the Xunta de Galicia."
      },
      cover: {
        src: "assets/argaquest.png",
        mini: "assets/argaquest.png",
        alt: { gl: "Captura de ArgaQuest", es: "Captura de ArgaQuest", en: "Screenshot of ArgaQuest" }
      },
      url: "https://argaquest.fernandowirtz.com/",
      myRole: { gl: "Project Manager e frontend", es: "Project Manager y frontend", en: "Project Manager and front end" },
      tags: ["React", "Spring Boot", "WebSockets", "Project Management"],
      figures: [
        {
          value: "1.º",
          label: { gl: "premio de Innovación Educativa", es: "premio de Innovación Educativa", en: "prize for Educational Innovation" }
        },
        { value: "4", label: { gl: "medios fixéronse eco", es: "medios se hicieron eco", en: "media outlets covered it" } }
      ],
      gallery: [],
      press: [
        {
          label: { gl: "El Ideal Gallego (o xogo)", es: "El Ideal Gallego (el juego)", en: "El Ideal Gallego (the game)" },
          url: "https://www.elidealgallego.com/a-coruna/2026-05-07/el-ies-fernando-wirtz-crea-argaquest-un-videojuego-para-dinamizar-la-lengua-gallega-854108.html"
        },
        {
          label: { gl: "El Ideal Gallego (o premio)", es: "El Ideal Gallego (el premio)", en: "El Ideal Gallego (the prize)" },
          url: "https://www.elidealgallego.com/a-coruna/2026-05-27/o-ies-fernando-wirtz-da-coruna-recibe-2-000-euros-grazas-a-un-videoxogo-que-impulsa-a-lingua-galega-858142.html"
        },
        {
          label: "Neofalantes",
          url: "https://neofalantes.gal/un-oso-letras-e-moito-vocabulario-asi-e-argaquest-o-videoxogo-galego-creado-nun-instituto-da-coruna/"
        },
        { label: "CSIF", url: "https://www.csif.es/es/articulo/galicia/educacion/91509" }
      ],
      sections: [
        {
          id: "about",
          paragraphs: [
            {
              gl: "Xogo educativo en galego que combina a aprendizaxe de vocabulario con dinámicas de xogo.",
              es: "Juego educativo en gallego que combina el aprendizaje de vocabulario con dinámicas de juego.",
              en: "Educational game in Galician that combines vocabulary learning with game mechanics."
            },
            {
              gl: "Recibiu o Primeiro premio de Innovación Educativa en Dinamización Lingüística da Xunta de Galicia (curso 2025-26), que o recoñeceu como proxecto excelente.",
              es: "Recibió el Primer premio de Innovación Educativa en Dinamización Lingüística de la Xunta de Galicia (curso 2025-26), que lo reconoció como proyecto excelente.",
              en: "It received the First Prize for Educational Innovation in Language Promotion from the Xunta de Galicia, the Galician regional government (2025-26 school year), which recognised it as an outstanding project."
            }
          ]
        },
        {
          id: "role",
          list: [
            {
              gl: "Project Manager do equipo: planificación, reparto de tarefas e seguimento con Scrum.",
              es: "Project Manager del equipo: planificación, reparto de tareas y seguimiento con Scrum.",
              en: "Team Project Manager: planning, task assignment and follow-up with Scrum."
            },
            {
              gl: "Desenvolvemento do frontend en React e SCSS.",
              es: "Desarrollo del frontend en React y SCSS.",
              en: "Front-end development in React and SCSS."
            },
            {
              gl: "Apoio técnico transversal onde o proxecto o precisaba, incluído o multixogador en tempo real con WebSockets.",
              es: "Apoyo técnico transversal donde el proyecto lo necesitaba, incluido el multijugador en tiempo real con WebSockets.",
              en: "Cross-team technical support wherever the project needed it, including real-time multiplayer with WebSockets."
            }
          ]
        },
        {
          id: "steps",
          steps: [
            {
              title: { gl: "Dinámica", es: "Dinámica", en: "Gameplay" },
              text: {
                gl: "En cada partida recibes un conxunto de letras: vogais, consoantes e comodíns.",
                es: "En cada partida recibes un conjunto de letras: vocales, consonantes y comodines.",
                en: "Each round you get a set of letters: vowels, consonants and wildcards."
              }
            },
            {
              title: { gl: "Obxectivo", es: "Objetivo", en: "Goal" },
              text: {
                gl: "Formar palabras en galego nun tempo limitado; canto máis longas, máis puntos.",
                es: "Formar palabras en gallego en un tiempo limitado; cuanto más largas, más puntos.",
                en: "Make Galician words against the clock; the longer the word, the more points."
              }
            },
            {
              title: { gl: "Validación", es: "Validación", en: "Validation" },
              text: {
                gl: "As palabras compróbanse automaticamente co dicionario da Real Academia Galega.",
                es: "Las palabras se comprueban automáticamente con el diccionario de la Real Academia Galega.",
                en: "Words are checked automatically against the Real Academia Galega dictionary."
              }
            },
            {
              title: { gl: "Multixogador", es: "Multijugador", en: "Multiplayer" },
              text: {
                gl: "Xógase con amigos na aula ou a distancia, sen necesidade de rexistro.",
                es: "Se juega con amigos en el aula o a distancia, sin necesidad de registro.",
                en: "Play with friends in class or remotely, no sign-up needed."
              }
            }
          ]
        },
        {
          id: "stack",
          stack: [
            { layer: { gl: "Interface", es: "Interfaz", en: "Front end" }, items: ["React", "SCSS"] },
            { layer: { gl: "Servidor", es: "Servidor", en: "Back end" }, items: ["Java", "Spring Boot", "REST", "WebSockets", "JPA"] },
            { layer: { gl: "Calidade e equipo", es: "Calidad y equipo", en: "Quality & teamwork" }, items: ["Docker", "JUnit", "Git", "Scrum"] }
          ]
        },
        { id: "press", press: true }
      ]
    }
  ],

  // Experiencia y formación: las entradas con slug y detail tienen página propia (trayectoria/<slug>/).
  experience: [
    {
      date: {
        gl: "Mar. – xul. 2026 · Abr. – xul. 2025",
        es: "Mar. – jul. 2026 · Abr. – jul. 2025",
        en: "Mar – Jul 2026 · Apr – Jul 2025"
      },
      title: { gl: "Desenvolvedora full stack", es: "Desarrolladora full stack", en: "Full stack developer" },
      slug: "seidor",
      org: "Seidor",
      tags: ["React", "Java", "Spring Security", "APIs REST", "RPG FREE", "DB2", "n8n"],
      points: {
        gl: [
          "Migración dun sistema legacy: de pantallas green-screen a aplicacións web en React, con compoñentes e estilos reutilizables.",
          "Servizos REST sobre IBM i que devolven JSON para consumilos desde React.",
          "Seguridade con Java, Spring Boot e Spring Security.",
          "RPG FREE con SQL embebido sobre DB2: funcións, vistas e cursores.",
          "Avisos automáticos por correo con n8n, con logs e datos dos dashboards.",
          "Git/GitHub para o código fonte de IBM i e traballo en Scrum."
        ],
        es: [
          "Migración de un sistema legacy: de pantallas green-screen a aplicaciones web en React, con componentes y estilos reutilizables.",
          "Servicios REST sobre IBM i que devuelven JSON para consumirlos desde React.",
          "Seguridad con Java, Spring Boot y Spring Security.",
          "RPG FREE con SQL embebido sobre DB2: funciones, vistas y cursores.",
          "Avisos automáticos por correo con n8n, con logs y datos de los dashboards.",
          "Git/GitHub para el código fuente de IBM i y trabajo en Scrum."
        ],
        en: [
          "Legacy system migration: from green-screen applications to React web apps, with reusable components and styles.",
          "REST services on IBM i returning JSON to be consumed from React.",
          "Security with Java, Spring Boot and Spring Security.",
          "RPG FREE with embedded SQL on DB2: functions, views and cursors.",
          "Automated email alerts with n8n, carrying logs and dashboard data.",
          "Git/GitHub for IBM i source code and Scrum teamwork."
        ]
      },
      detail: {
        colors: ["#2c4a78", "#5b7fb8"],
        name: "Seidor",
        kind: { gl: "Experiencia · Desenvolvedora full stack", es: "Experiencia · Desarrolladora full stack", en: "Experience · Full stack developer" },
        tagline: {
          gl: "Da pantalla verde a React: migración dun sistema legacy IBM i, con servizos REST, Spring Security e automatización con n8n.",
          es: "De la pantalla verde a React: migración de un sistema legacy IBM i, con servicios REST, Spring Security y automatización con n8n.",
          en: "From green screen to React: migrating a legacy IBM i system, with REST services, Spring Security and n8n automation."
        },
        figures: [
          { value: "9", label: { gl: "meses a xornada completa", es: "meses a jornada completa", en: "months full time" } },
          { value: "2", label: { gl: "períodos: 2025 e 2026", es: "periodos: 2025 y 2026", en: "periods: 2025 and 2026" } },
          {
            value: "5",
            label: {
              gl: "capas: interface, servizos, datos, seguridade e automatización",
              es: "capas: interfaz, servicios, datos, seguridad y automatización",
              en: "layers: UI, services, data, security and automation"
            }
          }
        ],
        sections: [
          {
            id: "about",
            paragraphs: [
              {
                gl: "Integreime no equipo de desenvolvemento IBM i de Seidor para migrar un sistema legacy de xestión e conectalo con tecnoloxías web actuais. Estiven de abril a xullo de 2025 e de marzo a xullo de 2026, a xornada completa.",
                es: "Me integré en el equipo de desarrollo IBM i de Seidor para migrar un sistema legacy de gestión y conectarlo con tecnologías web actuales. Estuve de abril a julio de 2025 y de marzo a julio de 2026, a jornada completa.",
                en: "I joined Seidor's IBM i development team to migrate a legacy business system and connect it to today's web technologies. I was there from April to July 2025 and from March to July 2026, full time."
              },
              {
                gl: "Traballei en todas as capas: as pantallas novas en React, os servizos REST que as alimentan, a lóxica e os datos en RPG FREE e DB2, a seguridade con Spring Security e os avisos automáticos con n8n.",
                es: "Trabajé en todas las capas: las pantallas nuevas en React, los servicios REST que las alimentan, la lógica y los datos en RPG FREE y DB2, la seguridad con Spring Security y los avisos automáticos con n8n.",
                en: "I worked across every layer: the new React screens, the REST services that feed them, logic and data in RPG FREE and DB2, security with Spring Security and automated alerts with n8n."
              }
            ]
          },
          {
            id: "role",
            title: { gl: "Que fixen", es: "Qué hice", en: "What I did" },
            list: [
              {
                gl: "Migrar interfaces green-screen (DDS) a aplicacións web en React, con arquitectura de compoñentes e estilos reutilizables con variables CSS.",
                es: "Migrar interfaces green-screen (DDS) a aplicaciones web en React, con arquitectura de componentes y estilos reutilizables con variables CSS.",
                en: "Migrating green-screen (DDS) interfaces to React web applications, with a component architecture and reusable styles built on CSS variables."
              },
              {
                gl: "Crear servizos REST sobre IBM i que devolven datos en JSON para consumilos desde React.",
                es: "Crear servicios REST sobre IBM i que devuelven datos en JSON para consumirlos desde React.",
                en: "Building REST services on IBM i that return JSON data for React to consume."
              },
              {
                gl: "Tarefas de seguridade con Java, Spring Boot e Spring Security.",
                es: "Tareas de seguridad con Java, Spring Boot y Spring Security.",
                en: "Security work with Java, Spring Boot and Spring Security."
              },
              {
                gl: "Desenvolver programas en RPG FREE con SQL embebido sobre DB2: funcións escalares e de táboa, vistas e cursores integrados con pantallas de subficheiro.",
                es: "Desarrollar programas en RPG FREE con SQL embebido sobre DB2: funciones escalares y de tabla, vistas y cursores integrados con pantallas de subfichero.",
                en: "Developing RPG FREE programs with embedded SQL on DB2: scalar and table functions, views and cursors integrated with subfile screens."
              },
              {
                gl: "Automatizar con n8n o envío de correos con logs e información dos dashboards.",
                es: "Automatizar con n8n el envío de correos con logs e información de los dashboards.",
                en: "Automating emails with logs and dashboard information using n8n."
              },
              {
                gl: "Configurar Git/GitHub para o control de versións do código fonte de IBM i (IFS) e traballar con Scrum.",
                es: "Configurar Git/GitHub para el control de versiones del código fuente de IBM i (IFS) y trabajar con Scrum.",
                en: "Setting up Git/GitHub for version control of IBM i source code (IFS) and working in Scrum."
              }
            ]
          },
          {
            id: "stack",
            stack: [
              { layer: { gl: "Interface", es: "Interfaz", en: "Front end" }, items: ["React", { gl: "Variables CSS", es: "Variables CSS", en: "CSS variables" }] },
              { layer: { gl: "Servizos", es: "Servicios", en: "Services" }, items: ["APIs REST", "JSON"] },
              { layer: { gl: "Seguridade", es: "Seguridad", en: "Security" }, items: ["Java", "Spring Boot", "Spring Security"] },
              { layer: { gl: "Datos e IBM i", es: "Datos e IBM i", en: "Data and IBM i" }, items: ["RPG FREE", "SQL embebido", "DB2", "DDS"] },
              { layer: { gl: "Automatización", es: "Automatización", en: "Automation" }, items: ["n8n"] },
              { layer: { gl: "Equipo", es: "Equipo", en: "Teamwork" }, items: ["Git", "GitHub", "Scrum"] }
            ]
          },
          {
            id: "learnings",
            title: null,
            list: [
              {
                gl: "Levar unha aplicación de pantalla verde a unha interface web en React.",
                es: "Llevar una aplicación de pantalla verde a una interfaz web en React.",
                en: "Taking a green-screen application to a React web interface."
              },
              {
                gl: "Expor os datos dun sistema IBM i mediante servizos REST.",
                es: "Exponer los datos de un sistema IBM i mediante servicios REST.",
                en: "Exposing an IBM i system's data through REST services."
              },
              {
                gl: "SQL avanzado sobre DB2: funcións de táboa, vistas e cursores.",
                es: "SQL avanzado sobre DB2: funciones de tabla, vistas y cursores.",
                en: "Advanced SQL on DB2: table functions, views and cursors."
              },
              { gl: "Protexer unha aplicación con Spring Security.", es: "Proteger una aplicación con Spring Security.", en: "Securing an application with Spring Security." },
              { gl: "Automatizar avisos con n8n.", es: "Automatizar avisos con n8n.", en: "Automating alerts with n8n." },
              {
                gl: "Control de versións con Git nun contorno IBM i (IFS).",
                es: "Control de versiones con Git en un entorno IBM i (IFS).",
                en: "Version control with Git in an IBM i environment (IFS)."
              }
            ]
          }
        ]
      }
    }
  ],

  education: [
    {
      date: { gl: "2026 – 2027 · En curso", es: "2026 – 2027 · En curso", en: "2026 – 2027 · In progress" },
      title: {
        gl: "Especialización Dual en IA e Big Data",
        es: "Especialización Dual en IA y Big Data",
        en: "Dual Specialization Course in AI and Big Data"
      },
      slug: "ia-big-data",
      org: "IES Fernando Wirtz Suárez",
      detail: {
        colors: ["#1f3a66", "#8a6bb0"],
        badge: { gl: "● En curso", es: "● En curso", en: "● In progress" },
        kind: {
          gl: "Formación · IES Fernando Wirtz Suárez · 2026 – 2027",
          es: "Formación · IES Fernando Wirtz Suárez · 2026 – 2027",
          en: "Education · IES Fernando Wirtz Suárez · 2026 – 2027"
        },
        tagline: {
          gl: "Medio curso dentro: axentes con LangGraph e MCP, sistemas RAG, machine learning e clústeres de datos distribuídos.",
          es: "Medio curso dentro: agentes con LangGraph y MCP, sistemas RAG, machine learning y clústeres de datos distribuidos.",
          en: "Halfway through: agents with LangGraph and MCP, RAG systems, machine learning and distributed data clusters."
        },
        figures: [
          { value: "5", label: { gl: "materias de IA e Big Data", es: "asignaturas de IA y Big Data", en: "AI and Big Data subjects" } },
          { value: "3", label: { gl: "nodos de Cassandra nun clúster con Docker", es: "nodos de Cassandra en un clúster con Docker", en: "Cassandra nodes in a Docker cluster" } },
          { value: "14", label: { gl: "DataNodes de HDFS nunha práctica de integridade", es: "DataNodes de HDFS en una práctica de integridad", en: "HDFS DataNodes in an integrity lab" } }
        ],
        sections: [
          {
            id: "about",
            paragraphs: [
              {
                gl: "Curso de especialización dual en Intelixencia Artificial e Big Data no IES Fernando Wirtz Suárez, 2026-2027. Combina a parte de IA (modelos, aprendizaxe automática e programación) coa de datos (análise, infraestrutura e bases de datos distribuídas).",
                es: "Curso de especialización dual en Inteligencia Artificial y Big Data en el IES Fernando Wirtz Suárez, 2026-2027. Combina la parte de IA (modelos, aprendizaje automático y programación) con la de datos (análisis, infraestructura y bases de datos distribuidas).",
                en: "Dual specialization course in Artificial Intelligence and Big Data at IES Fernando Wirtz Suárez, 2026-2027. It combines AI (models, machine learning and programming) with data (analysis, infrastructure and distributed databases)."
              },
              {
                gl: "Lévoo ao lado de toVeriAI, onde xa integro cinco LLMs en produción e adestro en local VeriAI, o meu propio modelo.",
                es: "Lo llevo a la par que toVeriAI, donde ya integro cinco LLMs en producción y entreno en local VeriAI, mi propio modelo.",
                en: "I'm doing it alongside toVeriAI, where I already run five LLMs in production and train VeriAI, my own model, locally."
              }
            ]
          },
          {
            id: "subjects",
            title: { gl: "Materias", es: "Asignaturas", en: "Subjects" },
            list: [
              { gl: "Modelos de Intelixencia Artificial: axentes, LLMs con ferramentas e sistemas RAG.", es: "Modelos de Inteligencia Artificial: agentes, LLMs con herramientas y sistemas RAG.", en: "Artificial Intelligence Models: agents, tool-using LLMs and RAG systems." },
              { gl: "Sistemas de Aprendizaxe Automática: descenso do gradiente, embeddings, codificación de variables e avaliación de clasificadores.", es: "Sistemas de Aprendizaje Automático: descenso del gradiente, embeddings, codificación de variables y evaluación de clasificadores.", en: "Machine Learning Systems: gradient descent, embeddings, feature encoding and classifier evaluation." },
              { gl: "Programación de Intelixencia Artificial: Hugging Face, Pandas e NumPy.", es: "Programación de Inteligencia Artificial: Hugging Face, Pandas y NumPy.", en: "AI Programming: Hugging Face, Pandas and NumPy." },
              { gl: "Sistemas de Big Data: limpeza de datos e web scraping.", es: "Sistemas de Big Data: limpieza de datos y web scraping.", en: "Big Data Systems: data cleaning and web scraping." },
              { gl: "Big Data Aplicado: replicación en PostgreSQL, replica set de MongoDB, almacenamento de obxectos, teorema CAP, Cassandra e HDFS.", es: "Big Data Aplicado: replicación en PostgreSQL, replica set de MongoDB, almacenamiento de objetos, teorema CAP, Cassandra y HDFS.", en: "Applied Big Data: PostgreSQL replication, MongoDB replica sets, object storage, the CAP theorem, Cassandra and HDFS." }
            ]
          },
          {
            id: "built",
            title: { gl: "O que construín", es: "Lo que he construido", en: "What I've built" },
            list: [
              { gl: "Un sistema de axentes con LangGraph que xestiona arquivos a través dun servidor MCP propio: un enrutador reparte o traballo entre axentes de almacenamento, clasificación e consulta.", es: "Un sistema de agentes con LangGraph que gestiona archivos a través de un servidor MCP propio: un enrutador reparte el trabajo entre agentes de almacenamiento, clasificación y consulta.", en: "A LangGraph agent system that manages files through a custom MCP server: a router hands work to storage, classification and query agents." },
              { gl: "Un RAG que responde preguntas sobre documentos propios (PDF, Word, texto) e cita a fonte, con embeddings BGE-M3 e ChromaDB.", es: "Un RAG que responde preguntas sobre documentos propios (PDF, Word, texto) y cita la fuente, con embeddings BGE-M3 y ChromaDB.", en: "A RAG system that answers questions over custom documents (PDF, Word, text) and cites its sources, using BGE-M3 embeddings and ChromaDB." },
              { gl: "Un clasificador con scikit-learn para tarxetas de crédito: pipeline, curvas ROC e axuste do limiar para F1.", es: "Un clasificador con scikit-learn para tarjetas de crédito: pipeline, curvas ROC y ajuste del umbral para F1.", en: "A scikit-learn credit card classifier: pipeline, ROC curves and threshold tuning for F1." },
              { gl: "Embeddings con Keras/TensorFlow sobre as viaxes dos taxis de Nova York.", es: "Embeddings con Keras/TensorFlow sobre los viajes de los taxis de Nueva York.", en: "Keras/TensorFlow embeddings on New York taxi trips." },
              { gl: "Clasificación de tickets zero-shot con Hugging Face.", es: "Clasificación de tickets zero-shot con Hugging Face.", en: "Zero-shot ticket classification with Hugging Face." },
              { gl: "Un clúster de Cassandra de tres nodos con Docker para un parque eólico, en grupo; a miña parte foi a de datos.", es: "Un clúster de Cassandra de tres nodos con Docker para un parque eólico, en grupo; mi parte fue la de datos.", en: "A three-node Cassandra cluster with Docker for a wind farm, as a team; I handled the data side." },
              { gl: "Integridade de datos en HDFS: bloques, réplicas e sumas de verificación nun clúster de 14 DataNodes.", es: "Integridad de datos en HDFS: bloques, réplicas y sumas de verificación en un clúster de 14 DataNodes.", en: "Data integrity in HDFS: blocks, replicas and checksums on a 14-DataNode cluster." }
            ]
          },
          {
            id: "stack",
            stack: [
              { layer: { gl: "IA xenerativa", es: "IA generativa", en: "Generative AI" }, items: ["LangChain", "LangGraph", "MCP", "RAG", "ChromaDB", "Hugging Face", "Ollama"] },
              { layer: { gl: "Machine learning", es: "Machine learning", en: "Machine learning" }, items: ["Python", "scikit-learn", "TensorFlow/Keras", "Pandas", "NumPy", "Jupyter"] },
              { layer: { gl: "Datos", es: "Datos", en: "Data" }, items: ["Cassandra", "MongoDB", "PostgreSQL", "HDFS (Hadoop)", "Docker"] }
            ]
          },
          {
            id: "related",
            title: { gl: "Onde o aplico", es: "Dónde lo aplico", en: "Where I apply it" },
            related: [
              {
                kind: "project",
                slug: "toveriai",
                name: "toVeriAI",
                text: {
                  gl: "VeriAI: fine-tuning dun modelo propio co dataset da plataforma.",
                  es: "VeriAI: fine-tuning de un modelo propio con el dataset de la plataforma.",
                  en: "VeriAI: fine-tuning an in-house model on the platform's dataset."
                }
              }
            ]
          }
        ]
      }
    },
    {
      date: "2024 – 2026",
      title: {
        gl: "FP Dual Desenvolvemento de Aplicacións Web",
        es: "FP Dual Desarrollo de Aplicaciones Web",
        en: "Higher Vocational Degree in Web Application Development (dual)"
      },
      slug: "fp-daw",
      org: "IES Fernando Wirtz Suárez",
      detail: {
        colors: ["#7a3d1f", "#a4532a"],
        kind: {
          gl: "Formación · IES Fernando Wirtz Suárez · 2024 – 2026",
          es: "Formación · IES Fernando Wirtz Suárez · 2024 – 2026",
          en: "Education · IES Fernando Wirtz Suárez · 2024 – 2026"
        },
        tagline: {
          gl: "Ciclo superior dual: formación no instituto e traballo en empresa.",
          es: "Ciclo superior dual: formación en el instituto y trabajo en empresa.",
          en: "Dual higher vocational degree: classes at school and work at a company."
        },
        figures: [
          { value: "2", label: { gl: "anos de ciclo", es: "años de ciclo", en: "years" } },
          { value: "9", label: { gl: "meses en empresa (Seidor)", es: "meses en empresa (Seidor)", en: "months at a company (Seidor)" } },
          { value: "2", label: { gl: "proxectos destacados", es: "proyectos destacados", en: "standout projects" } }
        ],
        sections: [
          {
            id: "about",
            paragraphs: [
              {
                gl: "Ciclo superior de Desenvolvemento de Aplicacións Web en modalidade dual no IES Fernando Wirtz Suárez (A Coruña), de 2024 a 2026.",
                es: "Ciclo superior de Desarrollo de Aplicaciones Web en modalidad dual en el IES Fernando Wirtz Suárez (A Coruña), de 2024 a 2026.",
                en: "Higher vocational degree in Web Application Development, dual mode, at IES Fernando Wirtz Suárez (A Coruña), 2024 to 2026."
              },
              {
                gl: "Durante o ciclo traballei en Seidor, desenvolvín toVeriAI, hoxe en produción, e participei en ArgaQuest, premiado pola Xunta de Galicia.",
                es: "Durante el ciclo trabajé en Seidor, desarrollé toVeriAI, hoy en producción, y participé en ArgaQuest, premiado por la Xunta de Galicia.",
                en: "During the course I worked at Seidor, built toVeriAI, now live, and took part in ArgaQuest, awarded by the Xunta de Galicia."
              }
            ]
          },
          {
            id: "related",
            title: { gl: "Proxectos e experiencia do ciclo", es: "Proyectos y experiencia del ciclo", en: "Projects and experience" },
            related: [
              {
                kind: "project",
                slug: "toveriai",
                name: "toVeriAI",
                text: {
                  gl: "Plataforma de análise de novas con IA, hoxe en produción.",
                  es: "Plataforma de análisis de noticias con IA, hoy en producción.",
                  en: "AI news analysis platform, now live."
                }
              },
              {
                kind: "project",
                slug: "argaquest",
                name: "ArgaQuest",
                text: {
                  gl: "Plan Proxecta · Primeiro premio da Xunta de Galicia.",
                  es: "Plan Proxecta · Primer premio de la Xunta de Galicia.",
                  en: "Plan Proxecta · First prize from the Xunta de Galicia."
                }
              },
              {
                kind: "trail",
                slug: "seidor",
                name: "Seidor",
                text: { gl: "Full stack: seguridade en Java, servizos REST, React e n8n.", es: "Full stack: seguridad en Java, servicios REST, React y n8n.", en: "Full stack: Java security, REST services, React and n8n." }
              }
            ]
          }
        ]
      }
    },
    {
      date: "2026",
      title: { gl: "Curso de Project Management (220 h)", es: "Curso de Project Management (220 h)", en: "Project Management course (220 h)" },
      org: "Xunta de Galicia · Consultora Monte Alto"
    },
    {
      date: "2023 – 2025",
      title: {
        gl: "Máster en Programación Full Stack: aplicacións web",
        es: "Máster en Programación Full Stack: aplicaciones web",
        en: "Master's in Full Stack Programming: web applications"
      },
      org: "Tokio.School"
    },
    {
      date: "2017 – 2021",
      title: { gl: "Grao en Educación Social", es: "Grado en Educación Social", en: "Bachelor's Degree in Social Education" },
      org: "Universidade da Coruña (UDC)"
    }
  ],

  // Habilidades: «core» va arriba y más grande; después, por categoría.
  // Las que tienen logo en js/tech-icons.js lo muestran; el resto, solo el nombre.
  core: ["Java", "Spring Boot", "Spring Security", "React", "SQL"],
  skills: [
    { group: "Backend", items: ["JWT", "APIs REST", "JPA/Hibernate", "WebSockets", "RPG FREE (IBM i)"] },
    { group: "Frontend", items: ["Angular", "SCSS", "Vite"] },
    {
      group: { gl: "IA xenerativa", es: "IA generativa", en: "Generative AI" },
      items: [
        "LangChain", "LangGraph", "MCP", "RAG", "ChromaDB", "Hugging Face", "Ollama",
        { gl: "Fine-tuning de LLMs", es: "Fine-tuning de LLMs", en: "LLM fine-tuning" },
        { gl: "APIs de LLM (Gemini, Mistral…)", es: "APIs de LLM (Gemini, Mistral…)", en: "LLM APIs (Gemini, Mistral…)" }
      ]
    },
    {
      group: { gl: "Machine learning", es: "Machine learning", en: "Machine learning" },
      items: ["Python", "scikit-learn", "TensorFlow/Keras", "Pandas", "NumPy", "Jupyter"]
    },
    {
      group: { gl: "Datos e Big Data", es: "Datos y Big Data", en: "Data & Big Data" },
      items: ["MySQL", "PostgreSQL", "MongoDB", "Cassandra", "HDFS (Hadoop)", "DB2", "H2"]
    },
    { group: { gl: "Probas", es: "Pruebas", en: "Testing" }, items: ["JUnit", "Mockito", "Postman"] },
    { group: { gl: "Automatización e despregamento", es: "Automatización y despliegue", en: "Automation & deployment" }, items: ["n8n", "Docker", "Vercel", "Git", "GitHub"] },
    {
      group: { gl: "Metodoloxía", es: "Metodología", en: "Methodology" },
      items: ["Scrum", { gl: "Xestión de proxectos", es: "Gestión de proyectos", en: "Project management" }]
    }
  ],

  languages: [
    { name: { gl: "Castelán", es: "Español", en: "Spanish" }, level: { gl: "Nativo", es: "Nativo", en: "Native" } },
    { name: { gl: "Galego", es: "Gallego", en: "Galician" }, level: { gl: "Nativo", es: "Nativo", en: "Native" } },
    { name: { gl: "Inglés", es: "Inglés", en: "English" }, level: "B1/B2" }
  ]
};
