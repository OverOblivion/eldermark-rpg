export type RaceId = "human" | "elf";

export type ClassId = "warrior" | "mage" | "barbarian" | "cleric" | "rogue" | "bard" | "hunter";

export type AttributeId = "strength" | "dexterity" | "constitution" | "intelligence" | "charisma";

export interface AttributeDefinition {
  id: AttributeId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface RaceOption {
  id: RaceId;
  name: string;
  image: string;
  description: string;
  bonuses: Partial<Record<AttributeId, number>>;
}

export interface ClassOption {
  id: ClassId;
  name: string;
  image: string;
  description: string;
  primaryAttributes: AttributeId[];
}

export type AttributeAllocation = Record<AttributeId, number>;

export interface CharacterDraft {
  name: string;
  raceId: RaceId | null;
  classId: ClassId | null;
  attributes: AttributeAllocation;
}
