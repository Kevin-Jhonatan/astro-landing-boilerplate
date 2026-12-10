export type SocialPlatform = 'facebook' | 'tiktok' | 'whatsapp' | 'youtube' | 'email';

export interface SocialLink {
	platform: SocialPlatform;
	label: string;
	href: string;
}

export const supportEmail = 'hola@example.com';
export const whatsappHref = 'https://wa.me/15555550123';

export const socialLinks: SocialLink[] = [
	{ platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/yourbrand' },
	{ platform: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@yourbrand' },
	{ platform: 'whatsapp', label: 'WhatsApp', href: whatsappHref },
	{ platform: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@yourbrand' },
	{ platform: 'email', label: 'Correo electrónico', href: `mailto:${supportEmail}` },
];
