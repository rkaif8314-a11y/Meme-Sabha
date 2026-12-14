export type RunnerState='MENU'|'RUNNING'|'CRASHED'|'REVIVE_PROMPT'|'GAME_OVER'|'PAUSED';
export type ObstacleKind='barricade'|'cow'|'dustbin'|'speedbreaker'|'banner'|'flyover'|'chappal'|'auto'|'bus'|'podium';
export type PickupKind='coin'|'magnet'|'multiplier'|'shield'|'jetpack';
export type RunnerObject={id:number;lane:0|1|2;kind:ObstacleKind|PickupKind;y:number;active:boolean;nearMissChecked?:boolean};
export type RunnerStats={state:RunnerState;score:number;distance:number;coins:number;speed:number;multiplier:number;combo:number;best:number;activeSounds:number;fps:number;character:string;shield:boolean;magnet:boolean;jetpack:boolean;reviveAvailable:boolean;message:string;};
