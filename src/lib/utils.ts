/**
 * src/lib/utils.ts
 * Provides class-name composition helpers for the interface.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// TYPES
import type { ClassValue } from 'clsx';

/**
 * Combines conditional class names and resolves conflicting Tailwind utilities.
 *
 * @param inputs - Class values accepted by clsx.
 *
 * @returns A normalized class string with conflicting utilities merged.
 */
export function cn(...inputs: ClassValue[]): string {
	return twMerge(clsx(inputs));
}
