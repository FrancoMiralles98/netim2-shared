import type { AttributesRefKeys, BonusRefKeys, BonusTierLv, ItemWeightRarity, ItemWeightRarityConfig } from "../../bonus/bonus-index";
import type { subTypeEquip } from "../../item/entities-props/equip.type";
import type { CharacterPersistence } from "../../character/character-persistence.type";
import type { CharacterSpeciality } from "../../character/character-stats.type";
import { ActiveStatusEffectId, StatusEffectConfig } from "../../fight/fight.index";
import type { IdItemList } from "../../item/iditems/id-item-list.type";
import type { ItemDTO } from "../../item/item-dto";
import type { MissionDefinition } from "../../missions/mission.types";
import type { ForgeAttemptModifierConfig } from "../../npc/herrero.types";
import type { StoneCleaningEvent, StoneExtractionEvent, StoneSlotsRerolledEvent } from "../../npc/orfebre.types";
import type { UNIQUE_ID_SKILLS } from "../../skills/unique-id-skill.enum";
import type { ZoneNames } from "../zone-names.type";
/** Configuración pública del juego enviada por el backend al cliente. */
export type GameConfigResponse = {
    character: CharacterConfig;
    /** Identificador, owner y categoría de cada misión del catálogo. */
    missions: Pick<MissionDefinition, 'id' | 'owner' | 'category'>[];
    bonus: {
        /** Umbrales de rareza según el peso relativo de los bonus del ítem. */
        itemWeightRarity: ItemWeightRarityConfig;
    };
    attributes: {
        /** Aporte a las estadísticas por cada punto de atributo. */
        effects: Record<AttributesRefKeys, Partial<Record<BonusRefKeys, number>>>;
    };
    combat: {
        dodgePerMovementSpeed: number;
        spellDodgePerMovementSpeed: number;
        cooldownScaling: {
            maxReductionPercent: number;
            initialReductionPerPoint: number;
            decayRate: number;
            maxReductionPoints: number;
        };
        bonusEffects: {
            corta_curacion: number;
            penetration_flat_defense: number;
            penetracion_porcentual_defense: number;
            reflect_porcent_dmg: number;
        };
        statusEffect: Record<ActiveStatusEffectId, StatusEffectConfig>;
    };
    equipment: {
        slots: EquipmentSlotConfig[];
    };
    buff: {
        max_active_buff: number;
    };
    /** Configuración de cada zona, indexada por su nombre. */
    zonas: {
        [Name in ZoneNames]: ZoneConfig<Name>;
    };
    capitan: {
        /** ID del ítem necesario para reiniciar cada atributo. */
        reset_atributos: Record<AttributesRefKeys, number>;
        /** ID del ítem necesario para reiniciar la especialidad. */
        reset_especialidad: number;
    };
    herrero: {
        /** Consumibles de mejora con sus datos completos y efectos sobre el intento. */
        modifiers: ForgeModifierItemConfig[];
    };
    orfebre: {
        /** Acciones disponibles y el ítem de catálogo necesario para realizarlas. */
        actions: OrfebreActionItemConfig[];
        successChance: number;
    };
    encantador: {
        /** Cantidad máxima de bonus explícitos que pueden estar bloqueados en un equipo. */
        max_locked_explicit_bonuses: number;
        /** Valor máximo por rareza para cada categoría de equipamiento. */
        max_rarity_by_equip_type: Record<subTypeEquip, Record<ItemWeightRarity, number>>;
        /** Acciones disponibles y el material necesario para realizarlas. */
        actions: EnchantActionItemConfig;
        /** Probabilidades por tier de bonus para equipos normales y especiales. */
        equipment_tier_bonus_probabilities: {
            normal: Record<BonusTierLv, number>;
            special: Record<BonusTierLv, number>;
        };
        item_level_config: {
            scaling_per_item_lv: number;
            min_multiplier: number;
        };
    };
};
/** Reglas del encantador y materiales de catálogo según la acción y el nivel. */
export type EnchantActionItemConfig = {
    /** Nivel máximo inclusivo para utilizar los materiales de nivel bajo. */
    lowLevelMax: number;
    regularBonusLimit: number;
    /** Porcentaje de éxito al añadir explícitos o bonus 6/7. */
    additionSuccessChance: number;
    add: {
        low: ItemDTO;
        high: ItemDTO;
    };
    change: {
        low: ItemDTO;
        high: ItemDTO;
    };
    fifth: ItemDTO;
    add6_7: ItemDTO;
    change6_7: ItemDTO;
    /** Materiales para cambiar los implícitos aleatorios según el nivel del equipo. */
    changeRandomImplicit: {
        low: ItemDTO;
        high: ItemDTO;
    };
    /** Material para volver a sortear el itemLv del equipo. */
    rerollItemLv: ItemDTO;
    /** Material necesario para bloquear un bonus del equipo. */
    lockBonus: ItemDTO;
    /** Material necesario para desbloquear un bonus del equipo. */
    unlockBonus: ItemDTO;
};
/** Evento de extracción, limpieza o reroll de espacios y el ítem utilizado para esa acción. */
export type OrfebreActionItemConfig = {
    event: StoneExtractionEvent['type'] | StoneCleaningEvent['type'] | StoneSlotsRerolledEvent['type'];
    item: ItemDTO;
};
/** Ítem de catálogo y reglas que aplica al utilizarlo en una mejora del herrero. */
export type ForgeModifierItemConfig = {
    item: ItemDTO;
    config: ForgeAttemptModifierConfig;
};
/** Niveles, ítems y requisitos de desbloqueo de una zona. */
export type ZoneConfig<Name extends ZoneNames = ZoneNames> = {
    name: Name;
    /** Niveles mínimo y máximo de los enemigos de la zona. */
    mobsLevls: [min: number, max: number];
    idItems: IdItemList[];
    lvToUnlock?: number;
    cost?: number;
};
/** Configuración correspondiente al personaje que recibe la respuesta. */
export type CharacterConfig = CharacterAttributeCaps & {
    /** Nivel mínimo requerido para elegir una especialidad. */
    min_speciality_level: number;
    /** Habilidades de las especialidades incluidas en la configuración. */
    idSkillsSpeciality: SpecialitySkillsConfig[];
};
/** Límites de VIT, INT, STR y DEX para una raza o especialidad concreta. */
export type AttributeCaps = Record<AttributesRefKeys, number>;
/**
 * Límites de atributos de la raza y de las especialidades incluidas en la configuración.
 *
 * @property {AttributeCaps} race - Caps de la raza del personaje, sin incluir las demás razas.
 * @property {SpecialityAttributeCaps[]} speciality - Caps por especialidad. Puede ser una lista vacía
 * y no requiere incluir todas las especialidades del juego.
 */
export type CharacterAttributeCaps = {
    race: AttributeCaps;
    speciality: SpecialityAttributeCaps[];
};
/** Caps de atributos correspondientes a una especialidad concreta. */
export type SpecialityAttributeCaps = {
    specialidad: CharacterSpeciality;
    caps: AttributeCaps;
};
/** IDs de las habilidades correspondientes a una especialidad concreta. */
export type SpecialitySkillsConfig = {
    specialidad: CharacterSpeciality;
    idSkills: UNIQUE_ID_SKILLS[];
};
/**
 * Configuración de compra de un set de equipamiento.
 *
 * @property slot - Número de set de equipamiento: 1, 2 o 3.
 * @property cost - Costo de desbloqueo en la moneda indicada; 0 para un set gratuito.
 * @property currency - Moneda utilizada para desbloquear el set: yang o monedas de dragón.
 *
 * @example { slot: 2, cost: 500_000, currency: 'yang' }
 */
export type EquipmentSlotConfig = {
    slot: CharacterPersistence['equipo_selected'];
    cost: number;
    currency: 'yang' | 'md';
};
