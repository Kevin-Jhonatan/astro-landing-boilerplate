export type ComparisonKey = 'downloads' | 'resources' | 'updates' | 'support' | 'teamLicense';

export interface PlanComparison {
	downloads: string;
	resources: string;
	updates: boolean;
	support: string;
	teamLicense: boolean;
}

export interface SubscriptionPlan {
	id: string;
	title: string;
	description: string;
	priceMonthly: number;
	priceAnnual: number;
	totalAnnual: number;
	discount?: number;
	free?: boolean;
	features: string[];
	href?: string;
	actionLabel?: string;
	featured?: boolean;
	featuredLabel?: string;
	comparison: PlanComparison;
}

export const comparisonFeatures: { key: ComparisonKey; label: string }[] = [
	{ key: 'downloads', label: 'Descargas incluidas' },
	{ key: 'resources', label: 'Acceso al catálogo' },
	{ key: 'updates', label: 'Nuevos recursos' },
	{ key: 'support', label: 'Tipo de soporte' },
	{ key: 'teamLicense', label: 'Licencia para equipos' },
];

export const subscriptionPlans: SubscriptionPlan[] = [
	{
		id: 'gratis',
		title: 'Gratis',
		description: 'Conoce la biblioteca y empieza a crear sin pagar.',
		priceMonthly: 0,
		priceAnnual: 0,
		totalAnnual: 0,
		free: true,
		href: '/signup?plan=gratis',
		actionLabel: 'Empezar gratis',
		features: ['5 recursos de inicio', '1 colección personal', 'Comunidad de creadores'],
		comparison: {
			downloads: '5 recursos',
			resources: 'Selección gratuita',
			updates: false,
			support: 'Comunidad',
			teamLicense: false,
		},
	},
	{
		id: 'esencial',
		title: 'Esencial',
		description: 'Las herramientas esenciales para organizar tus ideas y avanzar.',
		priceMonthly: 12,
		priceAnnual: 10,
		totalAnnual: 120,
		features: ['20 descargas al mes', 'Biblioteca esencial', 'Plantillas nuevas cada mes', 'Soporte por correo'],
		comparison: {
			downloads: '20 al mes',
			resources: 'Catálogo esencial',
			updates: true,
			support: 'Correo',
			teamLicense: false,
		},
	},
	{
		id: 'plus',
		title: 'Plus',
		description: 'Libera todo el catálogo y mantén tus proyectos en movimiento.',
		priceMonthly: 24,
		priceAnnual: 20,
		totalAnnual: 240,
		discount: 20,
		features: ['Descargas ilimitadas', 'Catálogo completo', 'Nuevos lanzamientos', 'Soporte prioritario'],
		featured: true,
		comparison: {
			downloads: 'Ilimitadas',
			resources: 'Catálogo completo',
			updates: true,
			support: 'Prioritario',
			teamLicense: false,
		},
	},
	{
		id: 'studio',
		title: 'Studio',
		description: 'Una biblioteca compartida para equipos que crean en conjunto.',
		priceMonthly: 49,
		priceAnnual: 40,
		totalAnnual: 480,
		features: ['Todo lo incluido en Plus', 'Hasta 5 miembros', 'Biblioteca compartida', 'Atención prioritaria'],
		comparison: {
			downloads: 'Ilimitadas',
			resources: 'Catálogo completo',
			updates: true,
			support: 'Prioritario',
			teamLicense: true,
		},
	},
];
