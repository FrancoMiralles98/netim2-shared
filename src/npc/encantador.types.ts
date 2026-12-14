import { BonusCategory, BonusTierLv, BonusType } from "../bonus/bonus-index";
import type { BonusInItem } from "../bonus/bonus-in-item.type";
import { InventoryItem } from "../inventory/inventory-item.type";
import { InventoryChangeResult } from "../inventory/item-to-update.types";
import { subTypeEquip } from "../item/item-index";

/** Contrato provisional para netim2-shared: identifica la instancia de equipo en inventario. */
export interface EnchantItemRequest {
    itemId: string;
}

/** Operación completada, para distinguir la acción en el frontend. */
export type EnchantOperation =
    | 'add_explicit'
    | 'add_fifth'
    | 'add_6_7'
    | 'change_explicit'
    | 'change_6_7'
    | 'change_random_implicit'
    | 'reroll_itemlv'
    | 'lock_bonus'
    | 'unlock_bonus';

/** Un fallo de adición consume el material, pero conserva todos los bonus del equipo. */
export type EnchantOutcome = 'success' | 'failed';

/** Equipo final, consumo y resultado para el frontend. Añadir explícitos o 6/7 puede fallar; cambiarlos siempre tiene éxito. */
export interface EnchantItemResponse {
    item: Extract<InventoryItem, { type: 'equip' }>;
    updatedItems: InventoryChangeResult[];
    operation: EnchantOperation;
    outcome: EnchantOutcome;
}

/** ID de instancia del equipo y referencia del bonus que se desea bloquear. */
export interface LockBonusRequest extends EnchantItemRequest {
    bonusRef: BonusInItem['bonusRef'];
}

/** ID de instancia del equipo y referencia del bonus que se desea desbloquear. */
export type UnlockBonusRequest = LockBonusRequest;

/** Equipo completo con el bonus bloqueado y cantidades finales de los materiales consumidos. */
export type LockBonusResponse = EnchantItemResponse & {
    operation: 'lock_bonus';
    outcome: 'success';
};

/** Equipo completo con el bonus desbloqueado y cantidades finales de los materiales consumidos. */
export type UnlockBonusResponse = EnchantItemResponse & {
    operation: 'unlock_bonus';
    outcome: 'success';
};

/** Usa el mismo contrato que el cambio de bonus explícitos para cambiar los implícitos aleatorios. */
export type ChangeRandomImplicitRequest = EnchantItemRequest;

/** Equipo final y consumo del cambio de implícitos aleatorios. */
export type ChangeRandomImplicitResponse = EnchantItemResponse & {
    operation: 'change_random_implicit';
    outcome: 'success';
};

/** IDs de instancia del equipo y del material usado para volver a sortear su itemLv. */
export interface RerollItemLvRequest extends EnchantItemRequest {
    materialItemId: string;
}

/** Equipo completo con el nuevo itemLv y cantidades finales de los materiales consumidos. */
export type RerollItemLvResponse = EnchantItemResponse & {
    operation: 'reroll_itemlv';
    outcome: 'success';
    previousItemLv: number;
};

/** Contratos provisionales del catálogo del encantador para trasladar a netim2-shared. */
export interface GetEnchantBonusesRequest {
    subTypeEquip: subTypeEquip;
}

export type EnchantGenericBonus = BonusType & {
    category: Extract<BonusCategory, { type: 'generic' }>;
};

export type EnchantBonus6_7 = BonusType & {
    category: Extract<BonusCategory, { type: 'bonus6_7' }>;
};

/** Definiciones completas y rangos base; no representan los rolls de una instancia. */
export interface GetEnchantBonusesResponse {
    subTypeEquip: subTypeEquip;
    tiers: Record<BonusTierLv, EnchantGenericBonus[]>;
    bonus6_7: EnchantBonus6_7[];
}
