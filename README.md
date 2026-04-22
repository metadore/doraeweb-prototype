# Doraeweb Prototype

<p align="center">
  <img src="./public/readme/doraemon-rooftop.jpg" alt="Doraemon and Nobita on a moonlit rooftop" width="100%" />
</p>

<p align="center">
  <strong>Arcoistry</strong><br />
  <em>artismchemcoder</em>
</p>

<p align="center">
  A Doraemon-themed futuristic retro-pop portfolio built with Next.js, React Three Fiber, Framer Motion, GSAP, Zustand, and a gadget-catalog interface that blends chemistry, code, art, and cinematic interaction.
</p>

## What This Is

`doraeweb-prototype` is an interactive portfolio experience inspired by Doraemon's gadgets, soft sci-fi atmosphere, and playful sense of wonder.
Instead of making it feel like a children's page, the site uses Doraemon motifs as interface language:

- Anywhere Door transitions
- 4D Pocket card reveals
- Take-Copter cursor and scroll motion
- Chrono-Terminal timeline switching
- Doraemon flight visuals in the background
- City video atmosphere with layered overlays
- Virtualized gadget catalog for 100+ projects

## Doraemon Vibe

This repo leans into:

- `Doraemon Blue` for primary motion accents
- `Bell Yellow` for highlights and click feedback
- glassmorphism panels over a dark sci-fi backdrop
- cinematic motion rather than toy-like motion
- dreamy city-night energy inspired by Doraemon's quiet wonder moments

## Stack

- `Next.js` App Router + `TypeScript`
- `Tailwind CSS`
- `Framer Motion`
- `GSAP`
- `React Three Fiber` + `Drei`
- `Zustand`
- `react-window`

## Main Features

- `Chrono-Terminal` to switch between `PAST`, `PRESENT`, and `FUTURE`
- `Arcoistry 3D visualizer` running in a fixed canvas layer
- `Anywhere Door` animated transitions
- `Gadget Manual` modal per project card
- `Custom cursor` with improved fine-pointer handling
- `Idle easter egg` with Doraemon presence
- `Live system console` for status logs
- `GitHub import script` for seeding project data
- `Background media layer` with Doraemon city video support

## Project Structure

```text
src/
  app/
  canvas/
  data/
  hooks/
  lib/
  store/
  types/
  ui/
scripts/
public/
```

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Useful Commands

```bash
npm run dev
npm run lint
npm run build
npm run fetch-github
```

## Background Media

The portfolio supports a looping background video at:

```text
public/videos/doraemon-city.mp4
```

The current local build also includes a Doraemon-themed wallpaper used in this README:

```text
public/readme/doraemon-rooftop.jpg
```

## GitHub Import

To import public repositories into the project catalog:

```bash
GITHUB_USERNAME=your-username
GITHUB_TOKEN=optional-token
npm run fetch-github
```

After import, edit `src/data/projects.ts` to refine:

- `doraemonQuote`
- category mapping
- timeline mapping
- live demo links

## Visual Direction

This prototype is designed around the idea of:

> chemistry x code x art x Doraemon wonder

It aims for a polished interactive moodboard where the interface feels like a futuristic gadget archive rather than a standard portfolio grid.

## Status

This repo is actively shaped as a high-fidelity prototype.
The current version includes working visuals, motion systems, background media support, and GitHub-ready source structure.

## Credits

- Doraemon-inspired visual direction belongs to its original cultural inspiration
- Portfolio engineering and interaction implementation in this repo are custom-built for this prototype
