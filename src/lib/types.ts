/**
 * src/lib/types.ts
 * Defines shared domain types for Saibai corpus data.
 */

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * A Saibai genealogy entry with family relationships and optional media.
 */
export type Person = {
	id: string;
	name: string;
	spouseId: string | null;
	parents: string[];
	children: string[];
	annotations?: string[];
	clans: string[];
	audio?: { title: string; author: string; audio: string; date: string; source: string }[];
};
