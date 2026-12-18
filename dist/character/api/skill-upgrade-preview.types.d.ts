import type { InventoryItem } from '../../inventory/inventory-item.type';
import { InventoryChangeResult } from '../../inventory/item-to-update.types';
import type { SkillType } from '../../skills/skill-type';
import { CharacterPersistence } from '../character-persistence.type';
export type SkillUpgradeCost = {
    type: 'skill_points';
    amount: number;
} | {
    type: 'materials';
    items: {
        idItem: InventoryItem['idItem'];
        amount: number;
    }[];
};
export type GetSkillUpgradePreviewRequest = {
    skillId: SkillType['id'];
};
export type GetSkillUpgradePreviewResponse = {
    current: SkillType;
    next: SkillType | null;
    canUpgrade: boolean;
    /** null cuando no existe próximo nivel o todavía no se configuró su costo. */
    cost: SkillUpgradeCost | null;
    reason?: string;
};
/** No requiere datos del cliente: el servidor elige el material y calcula el reintegro. */
export type ResetCharacterSpecialityRequest = Record<string, never>;
export type ResetCharacterSpecialityResponse = {
    speciality: null;
    skills: CharacterPersistence['hab'];
    refundedPoints: number;
    puntos_habilidad: number;
    stats: CharacterPersistence['stats'];
    attributes: CharacterPersistence['atributos'];
    updatedItems: InventoryChangeResult[];
};
