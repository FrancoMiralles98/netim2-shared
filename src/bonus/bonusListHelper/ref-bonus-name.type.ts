export type BonusGeneralRefKeys =
  | 'ap'
  | 'ad'
  | 'def'
  | 'hp'
  | 'mana'
  | 'regen_hp'
  | 'regen_mana'
  | 'vh'
  | 'va'
  | 'vm'

export type BonusDañoRefKeys =
  | 'animales'
  | 'bonus_veneno'
  | 'bonus_fuego'
  | 'bonus_estado'
  | 'bonus_sangrado'
  | 'bonus_electrico'
  | 'critico'
  | 'chaman'
  | 'duracion_estado'
  | 'daño_critico'
  | 'guerrero'
  | 'doble_golpe'
  | 'demonios'
  | 'electrico'
  | 'habilidad'
  | 'incendio'
  | 'misticos'
  | 'medio_humanos'
  | 'monstruos'
  | 'media'
  | 'ninja'
  | 'orcos'
  | 'penetracion_habilidad'
  | 'penetracion'
  | 'sangrado'
  | 'sura'
  | 'veneno'

export type BonusDefensaRefKeys =
  | 'bloquear_ataques'
  | 'corta_curacion'
  | 'damage_taken'
  | 'def_campana'
  | 'def_chaman'
  | 'def_daga'
  | 'esquivar_hechizos'
  | 'def_desmayo'
  | 'def_dos_manos'
  | 'def_electrico'
  | 'def_espada'
  | 'def_fan'
  | 'def_flecha'
  | 'def_guerrero'
  | 'def_hab'
  | 'def_incendio'
  | 'def_magia'
  | 'def_media'
  | 'def_ninja'
  | 'def_retardo'
  | 'def_sangrado'
  | 'def_sura'
  | 'def_veneno'
  | 'esquivar_ataques'
  | 'mana_cost'
  | 'porcentage_mana_cost'
  | 'reflectar'
  | 'robo_vida'
  | 'vampirismo_hechizo';

export type BonusCCRefKeys = 'retardo' | 'desmayo';

export type BonusMiscsRefKeys =
  | 'bonus_yang'
  | 'bonus_exp'
  | 'chances_yang'
  | 'chances_objetos'
  | 'chances_raros'
  | 'chances_exp'
  | 'time_reduction';

export type StatsRefKeys =
  BonusMiscsRefKeys |
  BonusCCRefKeys |
  BonusDefensaRefKeys |
  BonusDañoRefKeys |
  BonusGeneralRefKeys

export type AttributesRefKeys = 'VIT' | 'INT' | 'STR' | 'DEX'


export type BonusDefinitionRefKeys = 
| 'regen_hp_porcentage'
| 'regen_mana_porcentage'
| 'corrupt_acc_VIT'
| 'corrupt_acc_misticos'
| 'corrupt_acc_STR'
| 'corrupt_acc_demonios'
| 'corrupt_acc_INT'
| 'corrupt_acc_orcos'
| 'corrupt_acc_DEX'
| 'corrupt_acc_animales'
| 'corrupt_acc_penetracion_habilidad'
| 'corrupt_acc_va'
| 'corrupt_acc_medio_humanos'
| 'corrupt_acc_monstruos'
| 'corrupt_acc_daño_critico'
| 'corrupt_acc_hp'
| 'corrupt_acc_mana'
| 'corrupt_acc_duracion_estado'
| 'corrupt_acc_bonus_electrico'
| 'corrupt_acc_vm'
| 'corrupt_acc_bonus_estado'
| 'corrupt_acc_regen_hp'
| 'corrupt_acc_regen_mana'
| 'corrupt_acc_bonus_veneno'
| 'corrupt_acc_vh'
| 'corrupt_acc_bonus_sangrado'
| 'corrupt_acc_def_hab'
| 'corrupt_acc_bonus_fuego'
| 'corrupt_acc_def_media'

export type BonusRefKeys =
  StatsRefKeys |
  AttributesRefKeys |
  BonusDefinitionRefKeys