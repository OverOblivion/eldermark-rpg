# ADR 0001: Start With Vanilla TypeScript

## Context

The long-term goal is to build a virtual tabletop platform with Electron, React, Node.js, databases and cloud infrastructure.

Starting with all of these tools at once would make it harder to understand the programming fundamentals behind the application.

## Decision

The first project will be Eldermark Character Creator, built with HTML, CSS and TypeScript, without React or backend services.

## Reason

This keeps the project small enough to finish while still requiring real programming decisions, such as data modeling, race bonuses, class selection, attribute allocation, UI updates and state inspection.

## Consequences

The first repository will show fundamentals clearly. Later projects can introduce React, APIs, databases, Docker, AWS and Electron in a more natural progression.
