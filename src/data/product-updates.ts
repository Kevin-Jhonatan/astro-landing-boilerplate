export type ProductUpdateStatus = 'available' | 'in-progress' | 'planned';

export interface ProductUpdate {
	title: string;
	description: string;
	status: ProductUpdateStatus;
	href?: string;
}

export const productUpdates: ProductUpdate[] = [
	{
		title: 'Biblioteca organizada por categorías',
		description: 'Explora recursos por tema y guarda tus favoritos para volver a ellos más rápido.',
		status: 'available',
		href: '/blog/ejemplo-de-actualizacion/',
	},
	{
		title: 'Colecciones compartidas para equipos',
		description: 'Reúne materiales en espacios compartidos para que el equipo pueda encontrarlos y usarlos.',
		status: 'in-progress',
	},
	{
		title: 'Recomendaciones según tus intereses',
		description: 'Descubre recursos sugeridos según las categorías y colecciones que más utilizas.',
		status: 'planned',
	},
];
