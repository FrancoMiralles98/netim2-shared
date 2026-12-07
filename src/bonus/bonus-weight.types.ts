export type ItemWeightRarity = 'Comun' | 'Magico' | 'Raro' | 'Epico' | 'Unico' | 'Ancestral';

/** Contrato provisional para trasladar a netim2-shared. */
export type ItemWeightRarityConfig = Record<ItemWeightRarity, {
    /** Porcentaje mínimo del peso máximo posible del ítem; inclusivo por defecto. */
    minPercentage: number;
    /** Si es true, el porcentaje debe ser estrictamente mayor que el mínimo. */
    minPercentageExclusive?: boolean;
}>;

/** Valoración calculada; no modifica el contrato persistido del equipo. */
export interface ItemWeightRating {
    rarity: ItemWeightRarity;
    weight: number;
    maxWeight: number;
    /** Calidad relativa entre 0 y 100, respecto de cinco bonus posibles. */
    percentage: number;
}
