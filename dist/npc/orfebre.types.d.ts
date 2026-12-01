import { InventoryItem } from "../inventory/inventory-item.type";
import { InventoryChangeResult } from "../inventory/item-to-update.types";
import { IdItemList, PiedrasInItem, UpgradeLv } from "../item/item-index";
/** IDs de instancia del inventario; no son IDs del catálogo. */
export interface InsertStoneRequest {
    equipmentItemId: string;
    stoneItemId: string;
}
/** Datos comunes del intento para reproducir sus efectos en el frontend. */
export interface StoneInsertionEventData {
    equipmentItemId: string;
    /** Piedra consumida, incluso cuando el resultado fue una Piedra Rota. */
    consumedStone: {
        itemId: string;
        idItem: IdItemList;
        upgradeLv: UpgradeLv;
    };
    /** Índice de base cero dentro de item.piedras. */
    slotIndex: number;
    insertedStone: PiedrasInItem;
}
/** El discriminador permite seleccionar la animación de éxito o rotura. */
export type StoneInsertionEvent = (StoneInsertionEventData & {
    type: 'stone_inserted';
}) | (StoneInsertionEventData & {
    type: 'stone_insert_failed';
});
export interface InsertStoneResponse {
    event: StoneInsertionEvent;
    /** Equipo completo con la piedra engarzada o rota y su posición original. */
    item: Extract<InventoryItem, {
        type: 'equip';
    }>;
    /** Cantidad final del stack consumido; sin cantidad significa eliminar la instancia. */
    updatedItems: InventoryChangeResult[];
}
/** Selecciona la primera piedra coincidente por catálogo dentro del equipo indicado. */
export interface ExtractStoneRequest {
    equipmentItemId: string;
    stoneIdItem: IdItemList;
}
/** Extracción garantizada cuando se cumplen los requisitos y hay espacio disponible. */
export interface StoneExtractionEvent {
    type: 'stone_extracted';
    equipmentItemId: string;
    /** Índice de base cero que tenía la piedra antes de extraerla. */
    slotIndex: number;
    extractedStone: PiedrasInItem;
}
export interface ExtractStoneResponse {
    event: StoneExtractionEvent;
    /** Equipo completo sin la piedra extraída. */
    item: Extract<InventoryItem, {
        type: 'equip';
    }>;
    /** Piedra recuperada con nuevo ID, posición y su upgradeLv original. */
    newItems: InventoryItem[];
    /** Cantidades finales y eliminaciones del consumible o stacks modificados. */
    updatedItems: InventoryChangeResult[];
}
/** Limpia todas las piedras rotas del equipo usando una unidad del consumible requerido. */
export interface CleanStonesRequest {
    equipmentItemId: string;
}
export interface StoneCleaningEvent {
    type: 'broken_stones_cleaned';
    equipmentItemId: string;
    /** Índices de base cero de las piedras rotas antes de la limpieza. */
    removedSlotIndexes: number[];
}
export interface CleanStonesResponse {
    event: StoneCleaningEvent;
    /** Equipo completo sin las piedras rotas. */
    item: Extract<InventoryItem, {
        type: 'equip';
    }>;
    /** Cantidad final del consumible; sin cantidad significa eliminar la instancia. */
    updatedItems: InventoryChangeResult[];
}
