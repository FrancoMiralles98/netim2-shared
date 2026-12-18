import { AttributesRefKeys } from "../../bonus/bonus-index";
import { InventoryChangeResult } from "../../inventory/item-to-update.types";
import { IdItemList } from "../../item/item-index";
import { Stats } from "../../shared/stats.types";
import { Atributos } from "../attributes.types";
import { CharacterPersistence } from "../character-persistence.type";
/** Contratos auxiliares hasta incorporarlos a netim2-shared. Una asignación por petición. */
export type IncreaseCharacterAttributeRequest = {
    attribute: AttributesRefKeys;
};
export type IncreaseCharacterAttributeResponse = {
    stats: Stats;
    attributes: Atributos;
    puntos_atributos: number;
};
export type CharacterIncreaseAttributeResult = {
    character: CharacterPersistence;
    response: IncreaseCharacterAttributeResponse;
};
export type ResetCharacterAttributeRequest = {
    attribute: AttributesRefKeys;
};
export type ResetCharacterAttributeResponse = {
    attribute: AttributesRefKeys;
    refundedPoints: number;
    puntos_atributos: number;
    stats: CharacterPersistence['stats'];
    attributes: CharacterPersistence['atributos'];
    updatedItems: InventoryChangeResult[];
};
/** Contratos temporales para trasladar posteriormente a netim2-shared. */
export type CharacterResetMaterial = {
    idItem: IdItemList;
    quantity: number;
};
