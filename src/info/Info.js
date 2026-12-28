import self from "../img/self.png";

import project1 from "../img/Projects/Project1/cover.jpg";
import project2 from "../img/Projects/Project2/cover.jpg";
import project3 from "../img/Projects/Project3/cover.jpg";
import project4 from "../img/Projects/Project4/cover.jpg";
import project5 from "../img/Projects/Project5/cover.jpg";


import p1_img1 from "../img/Projects/Project1/1.jpg";
import p1_img2 from "../img/Projects/Project1/2.jpg";
import p1_img3 from "../img/Projects/Project1/3.jpg";
import p1_img4 from "../img/Projects/Project1/4.jpg";
import p1_img5 from "../img/Projects/Project1/5.jpg";
import p1_img6 from "../img/Projects/Project1/6.jpg";
import p1_img7 from "../img/Projects/Project1/7.jpg";
import p1_img8 from "../img/Projects/Project1/8.jpg";

import p2_img1 from "../img/Projects/Project2/1.jpg";
import p2_img2 from "../img/Projects/Project2/2.jpg";
import p2_img3 from "../img/Projects/Project2/3.jpg";
import p2_img4 from "../img/Projects/Project2/4.jpg";
import p2_img5 from "../img/Projects/Project2/5.jpg";
import p2_img6 from "../img/Projects/Project2/6.jpg";

import p3_img1 from "../img/Projects/Project3/1.jpg";
import p3_img2 from "../img/Projects/Project3/2.jpg";

import p4_img1 from "../img/Projects/Project4/1.jpg";
import p4_img2 from "../img/Projects/Project4/2.jpg";
import p4_img3 from "../img/Projects/Project4/3.jpg";
import p4_img4 from "../img/Projects/Project4/4.jpg";

import p5_img1 from "../img/Projects/Project5/1.jpg";
import p5_img2 from "../img/Projects/Project5/2.jpg";
import p5_img3 from "../img/Projects/Project5/3.jpg";

export const websiteTitle = "Gessén Darién - Portafolio";
export const websiteTitles = {
    es: "Gessén Darién - Portafolio",
    en: "Gessén Darién - Portfolio"
};

export function getWebsiteTitle(lang = "es") {
    return websiteTitles[lang] || websiteTitles.es;
}

export let colors = ["rgb(0,255,164)", "rgb(166,104,255)"];
export let singlePage = false;

export const uiText = {
    es: {
        nav: {
            home: "Inicio",
            about: "Sobre mí",
            portfolio: "Portafolio"
        },
        home: {
            greetingPrefix: "Hola, soy ",
            avatarAlt: "imagen del desarrollador"
        },
        about: {
            aboutMe: "Sobre mí",
            skills: "Habilidades",
            proficientWith: "Dominio",
            exposedTo: "Conocimiento",
            languages: "Idiomas",
            certificates: "Certificados",
            otherThings: "Otras cosas sobre mí"
        },
        portfolio: {
            projectAltPrefix: "Proyecto",
            photoAltPrefix: "Foto",
            invalidVideo: "Video no válido",
            viewSite: "Ver Sitio",
            viewCode: "Ver Código"
        },
        languageSwitchLabel: "Switch language to English"
    },
    en: {
        nav: {
            home: "Home",
            about: "About Me",
            portfolio: "Portfolio"
        },
        home: {
            greetingPrefix: "Hi, I'm ",
            avatarAlt: "image of developer"
        },
        about: {
            aboutMe: "About Me",
            skills: "Skills",
            proficientWith: "Proficient With",
            exposedTo: "Exposed To",
            languages: "Languages",
            certificates: "Certificates",
            otherThings: "More About Me"
        },
        portfolio: {
            projectAltPrefix: "Project",
            photoAltPrefix: "Photo",
            invalidVideo: "Invalid video",
            viewSite: "View Site",
            viewCode: "View Code"
        },
        languageSwitchLabel: "Cambiar idioma a español"
    }
};

const sharedPortfolioMedia = {
    p1: {
        image: project1,
        stacks: ['JavaScript', 'CSS3', 'Snapchat API', 'TypeScript', 'MySQL'],
        live: "",
        source: "",
        gallery: [
            { type: "image", url: p1_img1 },
            { type: "image", url: p1_img2 },
            { type: "image", url: p1_img3 },
            { type: "image", url: p1_img4 },
            { type: "image", url: p1_img5 },
            { type: "image", url: p1_img6 },
            { type: "image", url: p1_img7 },
            { type: "image", url: p1_img8 }
        ]
    },
    p2: {
        image: project2,
        stacks: ['Python'],
        live: "https://gessendarien.github.io/petra-clipboard",
        source: "https://github.com/gessendarien/petra-clipboard",
        gallery: [
            { type: "image", url: p2_img1 },
            { type: "image", url: p2_img2 },
            { type: "image", url: p2_img3 },
            { type: "image", url: p2_img4 },
            { type: "image", url: p2_img5 },
            { type: "image", url: p2_img6 }
        ]
    },
    p3: {
        image: project3,
        stacks: ['Scheme'],
        live: "",
        source: "https://github.com/gessendarien/retropixel",
        gallery: [
            { type: "image", url: p3_img1 },
            { type: "image", url: p3_img2 }
        ]
    },
    p4: {
        image: project4,
        stacks: ['Typescript', 'React Native', 'Expo'],
        live: "https://gessendarien.github.io/pdfortuna-mobile",
        source: "https://github.com/gessendarien/pdfortuna-mobile",
        gallery: [
            { type: "image", url: p4_img1 },
            { type: "image", url: p4_img2 },
            { type: "image", url: p4_img3 },
            { type: "image", url: p4_img4 }
        ]
    },
    p5: {
        image: project5,
        stacks: ['Python', 'PyQt6', 'FastAPI', 'FFmpeg', 'Flutter'],
        live: "",
        source: "https://github.com/gessendarien/sandy-audiobooks",
        gallery: [
            { type: "image", url: p5_img1 },
            { type: "image", url: p5_img2 },
            { type: "image", url: p5_img3 }
        ]
    }
};

const baseInfo = {
    firstName: "Gessén",
    selfPortrait: self,
    gradient: `-webkit-linear-gradient(135deg, ${colors})`,
    baseColor: colors[0],
    socials: [
        {
            link: "https://github.com/gessendarien",
            icon: "fa fa-github",
            label: 'github'
        }
    ]
};

export const localizedInfo = {
    es: {
        ...baseInfo,
        position: "Desarrollador de Software",
        miniBio: [
            {
                emoji: "💻",
                text: "Tech Lead and Product Designer",
                link: ""
            },
            {
                emoji: '☕',
                text: 'Transformación digital',
                link: ""
            }
            /*{
                emoji: "📞",
                text: "",
                link: "tel:+52"
            },*/
        ],
        bio: "Profesional con +5 años de experiencia en desarrollo web y +3 años como UX/UI Product Designer. Implementando soluciones innovadoras en equipo para alcanzar objetivos estratégicos. Hábil en la coordinación de múltiples proyectos, garantizando cumplimiento de plazos, calidad y rentabilidad de acuerdo a estándares y requerimientos del cliente.",
        skills: {
            proficientWith: ['•React', '•React Native', '•Express', '•TypeScript', '•Python', '•Git', '•Github', '•SQL'],
            exposedTo: ['•Django', '•PHP', '•Docker', '•Firebase', '•Agile', '•Scrum'],
            lenguages: ['•Español nativo', '•Inglés B2']
        },
        education: [
            {
                name: "Diplomado en Transformación Digital en los Negocios y las Organizaciones - UNAM",
                icon: "https://www.unam.mx/sites/default/files/images/unam.svg"
            }
        ],
        certificate: [
            {
                name: "Desarrollo Web Oracle Next Education",
                link: "https://app.aluracursos.com/program/certificate/60ced51b-243a-4b83-83f2-682f8f08b53b",
                icon: "https://www.aluracursos.com/assets/api/programas/oracle-one.svg"
            },
            {
                name: "Data Science ONE",
                link: "https://app.aluracursos.com/user/gessendarien/degree-data-science-oci-oracle-one-15451/certificate",
                icon: "https://www.aluracursos.com/assets/api/programas/oracle-one.svg"
            }
        ],
        hobbies: {
            info: `Me gusta todo lo relacionado a tecnología, videojuegos y programación. 
            Me gusta viajar y hacer video resúmenes de mis viajes.
            Me encantan las películas de fantasía de los 80's y en general lo vintage; creo que por eso también me gusta tanto Stranger Things.
            Tengo varios gatos, les quiero un montón.
            `
        },
        portfolio: [
            {
                ...sharedPortfolioMedia.p1,
                title: "Museo MIDE",
                description:
                    `
                Desarrollé la aplicación <b>"Diálogos con el tiempo"</b> para el Museo Interactivo de Economía (MIDE) de la Ciudad de México.

                La aplicación está creada como un sitio web en modo <i>portrait</i>, donde todas las animaciones fueron hechas con CSS y JS <i>vanilla</i>. Se muestra dentro del museo como un “tótem”, donde los visitantes graban un mensaje dirigido a ellos mismos en el futuro, buscando generar conciencia sobre la importancia del ahorro y las buenas finanzas.

                El video utiliza un filtro con la <i>API</i> de Snapchat y TypeScript para simular vejez en el usuario que graba su mensaje, agregando stickers al video para ser enviado a su correo electrónico.
                El usuario también tiene la posibilidad de permitir compartir el video en una pantalla principal que funciona como un mural con todos quienes se hayan grabado en la aplicación.

                Actualmente se encuentra funcionando en el museo, quedando pendiente su lanzamiento en versión web y para dispositivos móviles, abierto a todo el público.
                `
            },
            {
                ...sharedPortfolioMedia.p2,
                title: "Petra Clipboard for Linux",
                description:
                    `
                Desarrollé un clipboard manager (gestor de portapapeles) para distribuciones del sistema operativo GNU/Linux.
                Soporta Wayland y X11, permitiendo funcionar en sistemas operativos derivados de Debian como Ubuntu y Linux Mint, entre otros.
                Aunque existen opciones de clipboard para Linux, incluso con interfaces gráficas amigables con el usuario final, Petra Clipboard es una opción que agrega funcionalidades que no se encontraban en otras alternativas, sin dejar de lado la experiencia de usuario y la interfaz, lo cual lo vuelve una herramienta útil, cómoda y fácil de usar para todo tipo de usuario en sistemas operativos Linux.
                Este programa nace de la necesidad de migrar de sistemas comerciales hacia el software libre sin dejar atrás herramientas que se volvieron indispensables para mí, por lo que evolucionó de un software personal hacia un desarrollo para compartirlo con todo aquel al que le pueda ser útil, bajo la filosofía open source.
                                `
            },
            {
                ...sharedPortfolioMedia.p3,
                title: "RetroPixel GIMP Plugin",
                description:
                    `
                Desarrollé un plugin para GIMP que permite convertir imágenes en texturas para objetos 3D tipo juegos de PS1 y N64.
                Este Plugin sólo funciona para la versión de GIMP 3 o superior y puede ser agregada a cualqueir sistema operativo que soporte el programa de manipulación de imágenes.
                `
            },
            {
                ...sharedPortfolioMedia.p4,
                title: "PDFortuna - Lector de PDF privado para Android",
                description:
                    `
                Esta app para Android es un lector de PDF, pero con una distinción única que fue la razón por la que se desarrolló: la privacidad.
                Existen muchos y completos lectores de PDF para teléfonos Android, pero son pocos los que realmente pueden garantizar la privacidad del usuario al otorgar permisos absolutos a todos los archivos del teléfono.
                PDFortuna garantiza que el acceso a tus archivos es solamente con el fin de mostrar todos los documentos esparcidos en tu teléfono en un mismo espacio para poder verlos, compartirlos, cambiarles el nombre o eliminarlos.
                No se recopila información ni se envía ningún dato a ningún servidor; solo muestra publicidad no invasiva a cambio.
                Puede parecer un lector más, e incluso con menos funciones, pero entre demasiadas opciones con demasiadas herramientas y sumado a la incertidumbre sobre el uso de tus archivos, esta app destaca sobre las demás.
                                `
            },
            {
                ...sharedPortfolioMedia.p5,
                title: "Sandy Audiobooks",
                description:
                    `
                Sandy Audiobooks es una aplicación de escritorio que convierte tus libros electrónicos en formato EPUB en audiolibros naturales organizados por capítulos. Permite importar tu biblioteca fácilmente, elegir entre distintas voces neuronales de alta calidad y gestionar la conversión capítulo por capítulo con masterización de audio mediante FFmpeg.

                Además de reproducir los audiolibros directamente en su interfaz de escritorio con memoria de progreso y control de velocidad, exporta archivos listos para escuchar en formato .m4b con capítulos y portada o carpetas de MP3 etiquetados, e incluye sincronización local por código QR para escucharlos desde el teléfono.
                `
            }
        ]
    },
    en: {
        ...baseInfo,
        position: "Software Developer",
        miniBio: [
            {
                emoji: "💻",
                text: "Tech Lead and Product Designer",
                link: ""
            },
            {
                emoji: '☕',
                text: 'Digital Transformation',
                link: ""
            }
        ],
        bio: "Professional with 5+ years of experience in web development and 3+ years as a UX/UI Product Designer, collaborating with teams to build innovative solutions that achieve strategic goals. Skilled in coordinating multiple projects while ensuring deadlines, quality, and profitability in alignment with client standards and requirements.",
        skills: {
            proficientWith: ['•React', '•React Native', '•Express', '•TypeScript', '•Python', '•Git', '•Github', '•SQL'],
            exposedTo: ['•Django', '•PHP', '•Docker', '•Firebase', '•Agile', '•Scrum'],
            lenguages: ['•Native Spanish', '•English B2']
        },
        education: [
            {
                name: "Diploma in Digital Transformation in Business and Organizations - UNAM",
                icon: "https://www.unam.mx/sites/default/files/images/unam.svg"
            }
        ],
        certificate: [
            {
                name: "Oracle Next Education Web Development",
                link: "https://app.aluracursos.com/program/certificate/60ced51b-243a-4b83-83f2-682f8f08b53b",
                icon: "https://www.aluracursos.com/assets/api/programas/oracle-one.svg"
            },
            {
                name: "Data Science ONE",
                link: "https://app.aluracursos.com/user/gessendarien/degree-data-science-oci-oracle-one-15451/certificate",
                icon: "https://www.aluracursos.com/assets/api/programas/oracle-one.svg"
            }
        ],
        hobbies: {
            info: `I enjoy everything related to technology, video games, and programming.
            I love traveling and making short video recaps of my trips.
            I'm a big fan of 80s fantasy movies and anything vintage—which is probably why I love Stranger Things so much.
            I have several cats, and I adore them.
            `
        },
        portfolio: [
            {
                ...sharedPortfolioMedia.p1,
                title: "MIDE Museum",
                description:
                    `
                I developed the <b>"Diálogos con el tiempo" (Dialogues with Time)</b> application for the Interactive Museum of Economics (MIDE) in Mexico City.

                The application was built as a <i>portrait</i>-mode web experience where all animations were crafted using CSS and <i>vanilla</i> JavaScript. It is displayed inside the museum as an interactive totem where visitors record a message to their future selves, raising awareness about the importance of saving and healthy personal finances.

                The video uses a filter powered by the Snapchat <i>API</i> and TypeScript to simulate aging on the visitor recording their message, adding stickers to the video before sending it to their email.
                Visitors can also opt in to share their video on a main display acting as a collective wall featuring everyone who has recorded a message in the exhibit.

                It is currently running live inside the museum, with an upcoming public web and mobile release.
                `
            },
            {
                ...sharedPortfolioMedia.p2,
                title: "Petra Clipboard for Linux",
                description:
                    `
                I developed a clipboard manager for GNU/Linux distributions.
                It supports both Wayland and X11, running smoothly on Debian-based operating systems such as Ubuntu and Linux Mint, among others.
                While other clipboard managers exist for Linux—even with user-friendly graphical interfaces—Petra Clipboard introduces capabilities missing from alternatives without compromising user experience or interface polish, making it a useful, comfortable, and intuitive tool for all kinds of Linux users.
                This project was born from the need to migrate from proprietary operating systems to free software without leaving behind tools that had become essential to my workflow, evolving from a personal utility into an open-source project shared with anyone who may find it helpful.
                `
            },
            {
                ...sharedPortfolioMedia.p3,
                title: "RetroPixel GIMP Plugin",
                description:
                    `
                I developed a GIMP plugin that converts images into retro textures for 3D assets inspired by PS1 and N64 era games.
                This plugin works with GIMP 3 or newer and can be installed on any operating system supported by the image editor.
                `
            },
            {
                ...sharedPortfolioMedia.p4,
                title: "PDFortuna - Private PDF Reader for Android",
                description:
                    `
                This Android app is a PDF reader built around one core distinction that motivated its creation: privacy.
                There are many feature-packed PDF readers for Android phones, yet very few can genuinely guarantee user privacy when granted full access to all files on the device.
                PDFortuna ensures that file access is used strictly to gather and display all documents scattered across your phone in one place so you can view, share, rename, or delete them.
                No personal information is collected and no data is ever sent to any server; it only displays non-intrusive ads in return.
                It may look like just another reader—even with fewer bells and whistles—but in a crowded market full of bloated tools and uncertainty around how your files are handled, this app stands apart.
                `
            },
            {
                ...sharedPortfolioMedia.p5,
                title: "Sandy Audiobooks",
                description:
                    `
                Sandy Audiobooks is a desktop application that turns your EPUB e-books into natural-sounding audiobooks organized by chapter. It lets you easily import your library, choose from high-quality neural voices, and manage chapter-by-chapter conversion with studio audio mastering powered by FFmpeg.

                In addition to playing audiobooks directly inside its desktop interface with progress memory and playback speed controls, it exports ready-to-listen .m4b files with chapters and cover art or tagged MP3 folders, and includes local QR-code sync so you can listen right from your phone.
                `
            }
        ]
    }
};

export function getLocalizedInfo(lang = "es") {
    return localizedInfo[lang] || localizedInfo.es;
}

export function getUiText(lang = "es") {
    return uiText[lang] || uiText.es;
}

export const info = localizedInfo.es;

//Si se necesita enviar vídeo de YouTube, usar en gallery { type: "video", url: "https://www.youtube.com/watch?v=yuTMWgOduFM" }
