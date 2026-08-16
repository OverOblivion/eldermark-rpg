import {
  ATTRIBUTE_POINT_POOL,
  BASE_ATTRIBUTE_VALUE,
  PRIMARY_ATTRIBUTE_TARGET,
  attributes,
  classes,
  races
} from "../data/options";
import type { AttributeId, CharacterDraft, ClassOption, RaceOption } from "../types";

export interface CharacterCreatorHandlers {
  classPreviewIndex: number;
  onNameChange: (name: string) => void;
  onRaceChange: (raceId: NonNullable<CharacterDraft["raceId"]>) => void;
  onClassChange: (classId: NonNullable<CharacterDraft["classId"]>) => void;
  onClassPreviewChange: (direction: 1 | -1) => void;
  onBack: () => void;
  onAttributeChange: (attributeId: AttributeId, direction: 1 | -1) => void;
}

export function renderCharacterCreator(
  draft: CharacterDraft,
  handlers: CharacterCreatorHandlers
): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "creator";

  wrapper.append(
    renderIntro(),
    renderNamePanel(draft.name, handlers.onNameChange),
    renderSummary(draft),
    renderCurrentStep(draft, handlers)
  );

  return wrapper;
}

function renderIntro(): HTMLElement {
  const header = document.createElement("header");
  header.className = "intro";
  header.innerHTML = "<p>Character creation</p>";
  return header;
}

function renderNamePanel(name: string, onNameChange: (name: string) => void): HTMLElement {
  const panel = document.createElement("section");
  panel.className = "name-panel";

  panel.innerHTML = `
    <label for="character-name">Character name</label>
    <input id="character-name" type="text" maxlength="24" value="${escapeHtml(name)}" placeholder="Example: Aren Valeborn" />
    <p>Name your character first to begin.</p>
  `;

  const input = panel.querySelector<HTMLInputElement>("input");
  input?.addEventListener("input", () => onNameChange(input.value));

  return panel;
}

function renderCurrentStep(draft: CharacterDraft, handlers: CharacterCreatorHandlers): HTMLElement {
  if (!draft.name.trim()) {
    return renderLockedStep();
  }

  if (!draft.raceId) {
    return renderRacePanel(handlers.onRaceChange);
  }

  if (!draft.classId) {
    return renderClassCarousel(handlers);
  }

  return renderAttributePanel(draft, handlers.onAttributeChange, handlers.onBack);
}

function renderLockedStep(): HTMLElement {
  const section = document.createElement("section");
  section.className = "panel empty-step";
  section.innerHTML = `
    <h2>Start with a name</h2>
    <p>The race, class and attributes will unlock after the character has a name.</p>
  `;
  return section;
}

function renderRacePanel(onRaceChange: (raceId: NonNullable<CharacterDraft["raceId"]>) => void): HTMLElement {
  const section = document.createElement("section");
  section.className = "panel step-panel race-panel";
  section.innerHTML = `
    <div class="panel__header">
      <h2>Choose race</h2>
    </div>
  `;

  const list = document.createElement("div");
  list.className = "race-list";

  for (const race of races) {
    const card = document.createElement("button");
    card.className = "race-card";
    card.type = "button";
    card.innerHTML = `
      <img src="${race.image}" alt="${race.name} portrait" />
      <strong>${race.name}</strong>
      <small>${race.description}</small>
      ${renderBonusBadges(race)}
    `;
    card.addEventListener("click", () => onRaceChange(race.id));
    list.append(card);
  }

  section.append(list);
  return section;
}

function renderClassCarousel(handlers: CharacterCreatorHandlers): HTMLElement {
  const section = document.createElement("section");
  section.className = "panel step-panel class-carousel";

  const activeClass = getClassByIndex(handlers.classPreviewIndex);

  section.innerHTML = `
    <div class="panel__header">
      <h2>Pick class</h2>
    </div>
  `;

  const body = document.createElement("div");
  body.className = "class-carousel__body";
  body.innerHTML = `
    <button type="button" class="arrow-button" aria-label="Previous class">&lsaquo;</button>
    <div class="class-preview">
      <img src="${activeClass.image}" alt="${activeClass.name} portrait" />
      <div>
        <h3>${activeClass.name}</h3>
        <p>${activeClass.description}</p>
        <span>Best attributes: ${getPrimaryText(activeClass)}</span>
      </div>
    </div>
    <button type="button" class="arrow-button" aria-label="Next class">&rsaquo;</button>
  `;

  const buttons = body.querySelectorAll<HTMLButtonElement>(".arrow-button");
  buttons[0].addEventListener("click", () => handlers.onClassPreviewChange(-1));
  buttons[1].addEventListener("click", () => handlers.onClassPreviewChange(1));

  const actions = renderStepActions("Back to race", "Choose this class", handlers.onBack, () =>
    handlers.onClassChange(activeClass.id)
  );

  section.append(body, actions);
  return section;
}

function renderAttributePanel(
  draft: CharacterDraft,
  onAttributeChange: (attributeId: AttributeId, direction: 1 | -1) => void,
  onBack: () => void
): HTMLElement {
  const section = document.createElement("section");
  section.className = "panel step-panel attribute-panel";
  const spentPoints = getSpentPoints(draft);
  const remainingPoints = ATTRIBUTE_POINT_POOL - spentPoints;

  section.innerHTML = `
    <div class="panel__header">
      <h2>Distribute points</h2>
    </div>
    <div class="point-pool">
      <strong>${remainingPoints}</strong>
      <span>points left</span>
    </div>
  `;

  const list = document.createElement("div");
  list.className = "attribute-list";

  for (const attribute of attributes) {
    const allocated = draft.attributes[attribute.id];
    const total = getTotalAttributeValue(draft, attribute.id);
    const attributeCap = getAttributeCap();
    const recommended = isRecommendedAttribute(draft, attribute.id);
    const row = document.createElement("article");
    row.className = recommended ? "attribute-row attribute-row--recommended" : "attribute-row";
    row.innerHTML = `
      <div>
        <strong>${attribute.label}${recommended ? '<em>recommended by class</em>' : ""}</strong>
        <small>${attribute.description}</small>
      </div>
      <div class="attribute-controls">
        <button type="button" aria-label="Decrease ${attribute.label}">-</button>
        <span>${total}</span>
        <button type="button" aria-label="Increase ${attribute.label}">+</button>
      </div>
    `;

    const buttons = row.querySelectorAll<HTMLButtonElement>("button");
    buttons[0].disabled = allocated <= 0;
    buttons[1].disabled = remainingPoints <= 0 || total >= attributeCap;
    buttons[0].addEventListener("click", () => onAttributeChange(attribute.id, -1));
    buttons[1].addEventListener("click", () => onAttributeChange(attribute.id, 1));
    list.append(row);
  }

  section.append(list, renderStepActions("Back to class", null, onBack));
  return section;
}

function renderStepActions(
  backLabel: string,
  primaryLabel: string | null,
  onBack: () => void,
  onPrimary?: () => void
): HTMLElement {
  const actions = document.createElement("div");
  actions.className = "step-actions";

  const backButton = document.createElement("button");
  backButton.className = "back-button";
  backButton.type = "button";
  backButton.textContent = backLabel;
  backButton.addEventListener("click", onBack);
  actions.append(backButton);

  if (primaryLabel && onPrimary) {
    const primaryButton = document.createElement("button");
    primaryButton.className = "primary-button";
    primaryButton.type = "button";
    primaryButton.textContent = primaryLabel;
    primaryButton.addEventListener("click", onPrimary);
    actions.append(primaryButton);
  }

  return actions;
}

function renderSummary(draft: CharacterDraft): HTMLElement {
  const section = document.createElement("aside");
  section.className = "summary";

  const race = draft.raceId ? getSelectedRace(draft) : null;
  const characterClass = draft.classId ? getSelectedClass(draft) : null;

  section.innerHTML = `
    <div>
      <p>Character sheet preview</p>
      <h2>${escapeHtml(draft.name.trim()) || "Unnamed adventurer"}</h2>
      <span>${race?.name ?? "No race"} ${characterClass ? characterClass.name : "No class"}</span>
    </div>
    <dl>
      ${attributes
        .map(
          (attribute) => `
            <div>
              <dt>${attribute.shortLabel}</dt>
              <dd>${getTotalAttributeValue(draft, attribute.id)}</dd>
            </div>
          `
        )
        .join("")}
    </dl>
  `;

  return section;
}

function renderBonusBadges(race: RaceOption): string {
  const badges = Object.entries(race.bonuses)
    .map(([attributeId, bonus]) => {
      const attribute = attributes.find((item) => item.id === attributeId);
      return attribute ? `<span>+${bonus} ${attribute.shortLabel}</span>` : "";
    })
    .join("");

  return `<div class="bonus-list">${badges}</div>`;
}

function getTotalAttributeValue(draft: CharacterDraft, attributeId: AttributeId): number {
  const race = draft.raceId ? getSelectedRace(draft) : null;
  const raceBonus = race?.bonuses[attributeId] ?? 0;
  const total = BASE_ATTRIBUTE_VALUE + draft.attributes[attributeId] + raceBonus;
  return Math.min(total, getAttributeCap());
}

function getSpentPoints(draft: CharacterDraft): number {
  return Object.values(draft.attributes).reduce((total, value) => total + value, 0);
}

function getSelectedRace(draft: CharacterDraft): RaceOption {
  return races.find((race) => race.id === draft.raceId) ?? races[0];
}

function getSelectedClass(draft: CharacterDraft): ClassOption {
  return classes.find((characterClass) => characterClass.id === draft.classId) ?? classes[0];
}

function getClassByIndex(index: number): ClassOption {
  const normalizedIndex = ((index % classes.length) + classes.length) % classes.length;
  return classes[normalizedIndex];
}

function isRecommendedAttribute(draft: CharacterDraft, attributeId: AttributeId): boolean {
  if (!draft.classId) {
    return false;
  }

  return getSelectedClass(draft).primaryAttributes.includes(attributeId);
}

function getAttributeCap(): number {
  return PRIMARY_ATTRIBUTE_TARGET;
}

function getPrimaryText(characterClass: ClassOption): string {
  return characterClass.primaryAttributes
    .map((attributeId) => {
      const attribute = attributes.find((item) => item.id === attributeId);
      return attribute?.shortLabel ?? "";
    })
    .filter(Boolean)
    .join(" / ");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
