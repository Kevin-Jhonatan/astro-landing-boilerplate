export type SocialPlatform = 'facebook' | 'tiktok' | 'whatsapp' | 'youtube' | 'email';

export interface SocialLink {
	platform: SocialPlatform;
	label: string;
	href: string;
}

export const supportEmail = 'hola@example.com';
const whatsappPhone = import.meta.env.PUBLIC_WHATSAPP?.replace(/\D/g, '');
export const whatsappHref = whatsappPhone ? `https://wa.me/${whatsappPhone}` : '';
export const floatingWhatsappHref = whatsappHref
	? `${whatsappHref}?text=${encodeURIComponent('Hola, quisiera conocer más sobre My Bus.')}`
	: '';

export const socialLinks: SocialLink[] = [
	...(whatsappHref ? [{ platform: 'whatsapp' as const, label: 'WhatsApp', href: whatsappHref }] : []),
	{ platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/yourbrand' },
	{ platform: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@yourbrand' },
	{ platform: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@yourbrand' },
	{ platform: 'email', label: 'Correo electrónico', href: `mailto:${supportEmail}` },
];
