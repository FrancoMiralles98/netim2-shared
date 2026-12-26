import { allFullNameBonusList } from "./bonus-list-full-name.enum";
import type { BonusRefKeys } from "./ref-bonus-name.type";
/**
 *
 * @param bonus - refrencia del bonus
 * @returns Nombre completo de la referencia. El mapa exige una entrada por cada BonusRefKeys.
 */
export declare const bonusFullNameByRef: (bonus: BonusRefKeys) => allFullNameBonusList;
