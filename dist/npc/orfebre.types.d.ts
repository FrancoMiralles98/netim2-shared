import { InventoryItem } from "../inventory/inventory-item.type";
import { InventoryChangeResult } from "../inventory/item-to-update.types";
import { IdItemList, PiedrasInItem, UpgradeLv } from "../item/item-index";
export interface InsertStoneRequest {
    equipmentItemId: string;
    stoneItemId: string;
}
export interface StoneInsertionEventData {
    equipmentItemId: string;
    consumedStone: {
        itemId: string;
        idItem: IdItemList;
        upgradeLv: UpgradeLv;
    };
    slotIndex: number;
    insertedStone: PiedrasInItem;
}
export type StoneInsertionEvent = (StoneInsertionEventData & {
    type: 'stone_inserted';
}) | (StoneInsertionEventData & {
    type: 'stone_insert_failed';
});
export interface InsertStoneResponse {
    event: StoneInsertionEvent;
    item: Extract<InventoryItem, {
        type: 'equip';
    }>;
    updatedItems: InventoryChangeResult[];
}
/** ID del equipo en inventario y UUID de la piedra dentro de su array piedras. */
export interface ExtractStoneRequest {
    equipmentItemId: string;
    stoneId: string;
}
export interface StoneExtractionEventData {
    equipmentItemId: string;
    stoneId: string;
    slotIndex: number;
}
/** El fallo convierte la piedra en rota, conservando su UUID para poder limpiarla. */
export type StoneExtractionEvent = (StoneExtractionEventData & {
    type: 'stone_extracted';
    extractedStone: PiedrasInItem;
}) | (StoneExtractionEventData & {
    type: 'stone_extraction_failed';
    originalStone: PiedrasInItem;
    brokenStone: PiedrasInItem;
});
export interface ExtractStoneResponse {
    event: StoneExtractionEvent;
    item: Extract<InventoryItem, {
        type: 'equip';
    }>;
    /** Piedra recuperada si tuvo éxito; vacío si se rompió durante la extracción. */
    newItems: InventoryItem[];
    updatedItems: InventoryChangeResult[];
}
/** Limpieza individual: consume una unidad del ítem requerido para quitar este UUID. */
export interface CleanStonesRequest {
    equipmentItemId: string;
    stoneId: string;
}
export interface StoneCleaningEvent {
    type: 'broken_stones_cleaned';
    equipmentItemId: string;
    stoneId: string;
    slotIndex: number;
}
export interface CleanStonesResponse {
    event: StoneCleaningEvent;
    item: Extract<InventoryItem, {
        type: 'equip';
    }>;
    updatedItems: InventoryChangeResult[];
}
/** IDs de instancia del equipo y del material de inventario usado para volver a sortear los espacios. */
export interface RerollStoneSlotsRequest {
    equipmentItemId: string;
    materialItemId: string;
}
/** Resultado del reroll de espacios para piedras, limitado por maxSlots del equipo. */
export interface StoneSlotsRerolledEvent {
    type: 'stone_slots_rerolled';
    equipmentItemId: string;
    previousSlots: number;
    slots: number;
}
/** Equipo completo con su nuevo slot y cantidades finales de los materiales consumidos. */
export interface RerollStoneSlotsResponse {
    event: StoneSlotsRerolledEvent;
    item: Extract<InventoryItem, {
        type: 'equip';
    }>;
    updatedItems: InventoryChangeResult[];
}
