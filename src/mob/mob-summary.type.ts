import { MobType } from "./mob.index";
import type { IdMissionsList } from "../missions/idMissions/id-mission-list.enum";
import type { MissionCategory } from "../missions/mission.types";

/** Información de catálogo para listar mobs sin estadísticas ni datos de combate. */
export type MobSummary = Pick<MobType,
    'discovery' | 'idMob' | 'dificultad' | 'ubication' | 'nombre' | 'lv' | 'enemie_type'> & {
    /** Misiones que tienen a este mob como objetivo. */
    missionTargets: {
        idMission: IdMissionsList;
        category: MissionCategory;
    }[];
};
