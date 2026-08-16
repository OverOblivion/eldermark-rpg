import "./styles.css";
import { ATTRIBUTE_POINT_POOL, createEmptyAllocation } from "./data/options";
import type { AttributeId, CharacterDraft } from "./types";
import { renderCharacterCreator } from "./ui/characterCreator";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root was not found.");
}

const appRoot = app;
let draft: CharacterDraft = createInitialDraft();
let classPreviewIndex = 0;

function createInitialDraft(): CharacterDraft {
  return {
    name: "",
    raceId: null,
    classId: null,
    attributes: createEmptyAllocation()
  };
}

function handleNameChange(name: string): void {
  const wasNamed = draft.name.trim().length > 0;
  const isNamed = name.trim().length > 0;

  draft = {
    ...draft,
    name
  };

  updateNamePreview();

  if (wasNamed !== isNamed) {
    render();
    restoreNameFocus(name.length);
  }
}

function handleRaceChange(raceId: CharacterDraft["raceId"]): void {
  draft = {
    ...draft,
    raceId,
    classId: null,
    attributes: createEmptyAllocation()
  };
  render();
}

function handleClassChange(classId: CharacterDraft["classId"]): void {
  draft = {
    ...draft,
    classId,
    attributes: createEmptyAllocation()
  };
  render();
}

function handleClassPreviewChange(direction: 1 | -1): void {
  classPreviewIndex += direction;
  render();
}

function handleBack(): void {
  if (draft.classId) {
    draft = {
      ...draft,
      classId: null,
      attributes: createEmptyAllocation()
    };
    render();
    return;
  }

  if (draft.raceId) {
    draft = {
      ...draft,
      raceId: null,
      classId: null,
      attributes: createEmptyAllocation()
    };
    render();
  }
}

function handleAttributeChange(attributeId: AttributeId, direction: 1 | -1): void {
  const currentValue = draft.attributes[attributeId];
  const spentPoints = Object.values(draft.attributes).reduce((total, value) => total + value, 0);

  if (direction === 1 && spentPoints >= ATTRIBUTE_POINT_POOL) {
    return;
  }

  if (direction === -1 && currentValue <= 0) {
    return;
  }

  draft = {
    ...draft,
    attributes: {
      ...draft.attributes,
      [attributeId]: currentValue + direction
    }
  };
  render();
}

function render(): void {
  appRoot.innerHTML = "";
  appRoot.append(
    renderCharacterCreator(draft, {
      classPreviewIndex,
      onNameChange: handleNameChange,
      onRaceChange: handleRaceChange,
      onClassChange: handleClassChange,
      onClassPreviewChange: handleClassPreviewChange,
      onBack: handleBack,
      onAttributeChange: handleAttributeChange
    })
  );
}

function updateNamePreview(): void {
  const previewName = appRoot.querySelector<HTMLHeadingElement>(".summary h2");

  if (previewName) {
    previewName.textContent = draft.name.trim() || "Unnamed adventurer";
  }
}

function restoreNameFocus(cursorPosition: number): void {
  const nameInput = appRoot.querySelector<HTMLInputElement>("#character-name");

  if (!nameInput) {
    return;
  }

  nameInput.focus();
  nameInput.setSelectionRange(cursorPosition, cursorPosition);
}

render();
