# Eldermark

Eldermark is a fantasy RPG project starting with a polished character creation screen built with HTML, CSS and TypeScript.

This is the first step toward a larger RPG game and virtual tabletop platform. The goal is to practice programming fundamentals before adding frameworks, backend services and infrastructure.

## Goals

- Build a finished browser-based project without relying on a frontend framework.
- Practice TypeScript models, functions, modules and DOM rendering.
- Document decisions clearly for an international portfolio.
- Keep commits small enough to show real development progress.

## Tech Stack

- HTML
- CSS
- TypeScript
- Vite

## Current Features

- Character naming as the first required step.
- Step-by-step character creation flow.
- Race selection using visual portraits.
- Race bonuses applied to character attributes.
- Class carousel with portrait art and class recommendations.
- Five core attributes with point distribution.
- Recommended attributes highlighted during allocation.
- Roll-under d20 calibration with a character creation cap of 14 for every attribute.
- Live character sheet preview.
- Responsive layout for desktop and mobile screens.

## Current Module

```txt
Eldermark Character Creator
```

## Project Structure

```txt
src/
  data/
    options.ts
  ui/
    characterCreator.ts
  main.ts
  styles.css
  types.ts
```

## Running Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## Learning Path

This repository focuses on fundamentals:

```txt
HTML -> CSS -> JavaScript -> TypeScript
```

Future projects will add:

```txt
React -> Next.js -> Node.js -> REST APIs -> PostgreSQL -> Docker -> AWS -> Electron
```
