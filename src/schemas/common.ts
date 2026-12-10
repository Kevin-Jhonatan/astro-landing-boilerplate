import { z } from 'astro/zod';

export const requiredString = (message = 'Este campo es obligatorio') =>
	z.string().trim().min(1, { message });

export const emailAddress = (message = 'Correo electrónico no válido') =>
	z.string().trim().email({ message });

export const phoneNumber = (message = 'Número de teléfono no válido') =>
	z.string().trim().regex(/^(\+\d{1,3})?\d{7,15}$/, { message });

export const urlAddress = (message = 'URL no válida') =>
	z.string().trim().url({ message });

export const numericString = (message = 'Solo se permiten números') =>
	z.string().trim().regex(/^\d+$/, { message });

export const minLength = (min: number, message?: string) =>
	z
		.string()
		.trim()
		.min(min, { message: message ?? `Debe tener al menos ${min} caracteres` });

export const maxLength = (max: number, message?: string) =>
	z
		.string()
		.trim()
		.max(max, { message: message ?? `No debe exceder ${max} caracteres` });
