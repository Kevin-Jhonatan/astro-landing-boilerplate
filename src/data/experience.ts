export interface ExperienceEntry {
	company: string;
	role: string;
	period: string;
	summary: string;
	highlights: string[];
	technologies: string[];
	current?: boolean;
}

export const experienceEntries: ExperienceEntry[] = [
	{
		company: 'Empresa de ejemplo',
		role: 'Desarrollador Full Stack',
		period: '2024 — Actualidad',
		summary: 'Participación en productos digitales desde la definición de necesidades hasta la entrega de experiencias web mantenibles.',
		highlights: ['Desarrollo de interfaces y servicios para productos en producción.', 'Colaboración con diseño, producto y equipos técnicos.'],
		technologies: ['React', 'TypeScript', 'Node.js'],
		current: true,
	},
	{
		company: 'Estudio digital de ejemplo',
		role: 'Desarrollador Frontend',
		period: '2021 — 2024',
		summary: 'Construcción y evolución de experiencias digitales para plataformas y organizaciones de distintos sectores.',
		highlights: ['Implementación de sitios y aplicaciones responsive.', 'Integración de contenido y servicios mediante APIs.'],
		technologies: ['React', 'Drupal', 'JavaScript'],
	},
	{
		company: 'Equipo de producto de ejemplo',
		role: 'Desarrollador Web',
		period: '2018 — 2021',
		summary: 'Desarrollo de funcionalidades web y mejoras continuas para herramientas de uso diario.',
		highlights: ['Mantenimiento y modernización de interfaces existentes.', 'Trabajo coordinado con equipos de desarrollo y operaciones.'],
		technologies: ['JavaScript', 'PHP', 'CSS'],
	},
	{
		company: 'Proyectos independientes de ejemplo',
		role: 'Desarrollador Web',
		period: '2016 — 2018',
		summary: 'Creación de sitios y herramientas web a partir de objetivos concretos de negocio.',
		highlights: ['Diseño e implementación de páginas web.', 'Acompañamiento desde el prototipo hasta la publicación.'],
		technologies: ['HTML', 'CSS', 'JavaScript'],
	},
	{
		company: 'Experiencia inicial de ejemplo',
		role: 'Desarrollador Junior',
		period: '2014 — 2016',
		summary: 'Primeros años de experiencia creando y dando soporte a sitios web.',
		highlights: ['Maquetación de páginas y componentes reutilizables.', 'Soporte y resolución de incidencias web.'],
		technologies: ['HTML', 'CSS', 'JavaScript'],
	},
];
