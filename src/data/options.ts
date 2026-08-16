import type { AttributeAllocation, AttributeDefinition, ClassOption, RaceOption } from "../types";

export const BASE_ATTRIBUTE_VALUE = 5;
export const ATTRIBUTE_POINT_POOL = 14;
export const PRIMARY_ATTRIBUTE_TARGET = 14;

export const attributes: AttributeDefinition[] = [
  {
    id: "strength",
    label: "Strength",
    shortLabel: "STR",
    description: "Physical power, melee damage and heavy actions."
  },
  {
    id: "dexterity",
    label: "Dexterity",
    shortLabel: "DEX",
    description: "Agility, initiative, precision and evasive movement."
  },
  {
    id: "constitution",
    label: "Constitution",
    shortLabel: "CON",
    description: "Health, endurance and resistance against danger."
  },
  {
    id: "intelligence",
    label: "Intelligence",
    shortLabel: "INT",
    description: "Arcane knowledge, investigation and tactical thinking."
  },
  {
    id: "charisma",
    label: "Charisma",
    shortLabel: "CHA",
    description: "Presence, persuasion, performance and social influence."
  }
];

export const races: RaceOption[] = [
  {
    id: "human",
    name: "Human",
    image: "/assets/human.png",
    description: "Adaptable, ambitious and reliable in almost any role.",
    bonuses: {
      strength: 1,
      constitution: 1,
      charisma: 1
    }
  },
  {
    id: "elf",
    name: "Elf",
    image: "/assets/elf.png",
    description: "Graceful, precise and naturally attuned to arcane arts.",
    bonuses: {
      dexterity: 2,
      intelligence: 1
    }
  }
];

export const classes: ClassOption[] = [
  {
    id: "warrior",
    name: "Warrior",
    image: "/assets/classes/warrior.png",
    description: "A trained frontline fighter with balanced offense and defense.",
    primaryAttributes: ["strength", "constitution"]
  },
  {
    id: "mage",
    name: "Mage",
    image: "/assets/classes/mage.png",
    description: "A scholar of magic who turns knowledge into raw power.",
    primaryAttributes: ["intelligence", "dexterity"]
  },
  {
    id: "barbarian",
    name: "Barbarian",
    image: "/assets/classes/barbarian.png",
    description: "A brutal combatant who survives through force and endurance.",
    primaryAttributes: ["strength", "constitution"]
  },
  {
    id: "cleric",
    name: "Cleric",
    image: "/assets/classes/cleric.png",
    description: "A divine caster who protects allies and punishes enemies.",
    primaryAttributes: ["charisma", "constitution"]
  },
  {
    id: "rogue",
    name: "Rogue",
    image: "/assets/classes/rogue.png",
    description: "A precise opportunist built around speed and careful strikes.",
    primaryAttributes: ["dexterity", "charisma"]
  },
  {
    id: "bard",
    name: "Bard",
    image: "/assets/classes/bard.png",
    description: "A performer who uses charm, wit and magic to control the scene.",
    primaryAttributes: ["charisma", "dexterity"]
  },
  {
    id: "hunter",
    name: "Hunter",
    image: "/assets/classes/hunter.png",
    description: "A patient marksman who tracks targets and controls distance.",
    primaryAttributes: ["dexterity", "intelligence"]
  }
];

export function createEmptyAllocation(): AttributeAllocation {
  return {
    strength: 0,
    dexterity: 0,
    constitution: 0,
    intelligence: 0,
    charisma: 0
  };
}
