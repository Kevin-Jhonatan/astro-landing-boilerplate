import { localizePath, type Locale } from '../i18n';

export interface Project {
	slug: string;
	title: string;
	category: string;
	description: string;
	image: string;
	imageAlt: string;
	technologies: string[];
	media?: ProjectMedia[];
	year?: string;
	yearIsExample?: boolean;
	href?: string;
}

export interface ProjectMedia {
	type: 'image' | 'video';
	src: string;
	alt: string;
	layout?: 'wide' | 'portrait' | 'square';
	poster?: string;
	caption?: string;
}

export function getProjectCardDestination(project: Project, locale: Locale = 'en') {
	const media = project.media ?? [];
	const imageCount = media.filter((item) => item.type === 'image').length;
	const videoCount = media.filter((item) => item.type === 'video').length;
	const hasGallery = imageCount > 1 || (imageCount > 0 && videoCount > 0);
	const detailHref = localizePath(`/proyectos/${project.slug}/`, locale);

	if (hasGallery) {
		return { href: detailHref, isExternal: false, label: `${locale === 'en' ? 'View details for' : 'Ver detalles de'} ${project.title}` };
	}

	if (project.href) {
		return { href: project.href, isExternal: true, label: `Visitar ${project.title}` };
	}

	return { href: detailHref, isExternal: false, label: `${locale === 'en' ? 'View details for' : 'Ver detalles de'} ${project.title}` };
}

export const projects: Project[] = [
	{
		slug: 'my-bus',
		title: 'My Bus',
		category: 'Movilidad',
		description: 'La operación diaria del transporte público, conectada en un mismo producto: administración para operadores, herramientas móviles y seguimiento de rutas en vivo.',
		image: '/projects/my-bus.png',
		imageAlt: 'Plataforma My Bus para la gestión del transporte público',
		technologies: ['React', 'Astro', 'Flutter', 'NestJS'],
		media: [
			{ type: 'video', src: '/videos/video.mp4', alt: 'Video de presentación de My Bus', poster: '/videos/my-bus-hero.webp', caption: 'Una mirada a la movilidad urbana que conecta My Bus.' },
		],
		year: '2025',
		href: 'https://www.mybus.lat',
	},
	{
		slug: 'cenco-malls',
		title: 'Cenco Malls',
		category: 'Retail',
		description: 'Un directorio interactivo para explorar tiendas y servicios y orientarse dentro del centro comercial.',
		image: '/projects/cenco-malls.png',
		imageAlt: 'Experiencia digital y directorios interactivos de Cenco Malls',
		technologies: ['Drupal', 'JavaScript', 'Acquia Site Studio'],
		media: [
			{ type: 'image', src: '/projects/cenco/cenco1.jpg', alt: 'Mapa interactivo y geolocalización en Cenco Malls', layout: 'portrait', caption: 'Mapa interactivo y ubicación del visitante.' },
			{ type: 'image', src: '/projects/cenco/cenco2.jpg', alt: 'Inicio de búsqueda de tiendas y servicios en Cenco Malls', layout: 'portrait', caption: 'Búsqueda de tiendas, categorías y servicios.' },
			{ type: 'image', src: '/projects/cenco/cenco3.jpg', alt: 'Directorio de tiendas de Cenco Malls', layout: 'square', caption: 'Directorio de tiendas organizado por nivel.' },
		],
		year: '2024–2025',
		yearIsExample: true,
		href: 'https://www.cencomalls.cl',
	},
	{
		slug: 'qhatubit',
		title: 'Qhatubit',
		category: 'Facturación',
		description: 'Un panel de facturación electrónica, construido desde cero para gestionar el trabajo desde la web con claridad.',
		image: '/projects/qhatubit.png',
		imageAlt: 'Panel de facturación electrónica de Qhatubit',
		technologies: ['Next.js', 'Spring Boot', 'MySQL'],
		year: '2025',
		yearIsExample: true,
		href: 'https://mi-factura.qhatubit.com/login',
	},
	{
		slug: 'openimis',
		title: 'openIMIS',
		category: 'Salud digital',
		description: 'Mapas y búsqueda por país ayudan a encontrar información en esta plataforma open source de financiamiento de salud.',
		image: '/projects/openimis.png',
		imageAlt: 'Plataforma openIMIS de financiamiento de salud',
		technologies: ['Drupal', 'React', 'PHP'],
		year: '2022–2024',
		yearIsExample: true,
		href: 'https://openimis.org/',
	},
	{
		slug: 'mit-commencement',
		title: 'MIT Commencement',
		category: 'Institucional',
		description: 'Evolución de la experiencia digital de graduación, con nuevas funcionalidades, estructuras de contenido y preparación de infraestructura.',
		image: '/projects/commencement-mit.png',
		imageAlt: 'Plataforma institucional MIT Commencement',
		technologies: ['Drupal', 'PHP', 'Pantheon'],
		year: '2021',
		yearIsExample: true,
		href: 'https://commencement.mit.edu/home',
	},
	{
		slug: 'cinesoft',
		title: 'CineSoft',
		category: 'Cine',
		description: 'Una suite para administrar el cine, publicar la cartelera, vender entradas y operar el punto de venta.',
		image: '/projects/cinesoft.png',
		imageAlt: 'Suite de gestión de CineSoft',
		technologies: ['React', 'Spring Boot', 'GraphQL'],
		year: '2022–2024',
		yearIsExample: true,
		href: 'https://www.cinegranrex.com.bo',
	},
	{
		slug: 'mi-tienda',
		title: 'Mi Tienda',
		category: 'Comercio',
		description: 'Un entorno unificado para que distintos negocios administren sus tiendas, con una base modernizada para crecer con cada cuenta.',
		image: '/projects/mi-tienda.png',
		imageAlt: 'Plataforma multitienda Mi Tienda',
		technologies: ['React', 'Spring Boot', 'Docker'],
		year: '2022',
		yearIsExample: true,
		href: 'https://inventario.mi-tienda.lat/',
	},
	{
		slug: 'wilcar-cursos',
		title: 'Wilcar Cursos',
		category: 'Educación',
		description: 'Una plataforma de cursos más ágil, con mejoras en rendimiento, analítica, notificaciones y el recorrido de postulación docente.',
		image: '/projects/wilcar-logo.png',
		imageAlt: 'Plataforma de cursos en línea Wilcar',
		technologies: ['React', 'Spring Boot', 'Google Analytics'],
		year: '2020–2021',
		yearIsExample: true,
		href: 'https://cursosdetejidoswilcar.com/',
	},
	{
		slug: 'sabor-digital',
		title: 'Sabor Digital',
		category: 'Equipos',
		description: 'Una plataforma administrativa con acceso protegido y notificaciones que ayudan a los equipos a mantenerse coordinados.',
		image: '/projects/sabor-logo.png',
		imageAlt: 'Plataforma administrativa de Sabor Digital',
		technologies: ['React', 'Spring Boot', 'Google Sign-In'],
		year: '2024',
		yearIsExample: true,
		href: 'https://app.sabordigital.lat/iniciar-sesion',
	},
];

export const spotlightProject = projects[0];
export const featuredProjects = projects.slice(1, 4);
export const otherProjects = projects.slice(4);
