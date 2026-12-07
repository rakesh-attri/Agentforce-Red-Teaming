# Agentforce Red Teaming & Prompt Injection Study Guide

An interactive 26-week learning portal and study guide for mastering Salesforce Agentforce red teaming, prompt injection defense, Python red-team harness engineering, and secure agentic architecture.

## Features

- **Dual-Mode Learn Theme**: Switch between **Warm Paper** (light reading mode) and **Midnight Lab** (dark coding mode), adjust reading font sizes (`SM` / `MD` / `LG`), and toggle distraction-free **Focus Mode**.
- **26-Week Curriculum (Phases 0–7)**: Covers Python & Agentforce org setup, LLM/injection foundations, Agentforce internals & ForcedLeak case study, 15-category attack taxonomy, Python red-team harness, end-to-end engagement, defense-in-depth & CI regression, and expert multi-agent/governance topics.
- **Interactive Lab Tracking**: Step-by-step lab checkboxes, phase gate verification, OS-aware terminal snippets (**Windows PowerShell** / **macOS Bash**), syntax-highlighted code blocks with copy buttons, and inline per-lab notes.
- **Attack Surface & Taxonomy Explorer**: Visual 4-Inlets → Atlas Reasoning Engine → 3-Outputs diagram paired with an OWASP LLM-filterable taxonomy matrix.
- **Flashcards & Quick Quiz**: Active-recall study deck with mastery tracking and multiple-choice self-checks.
- **Local Lab Notebook & Backup**: Persistent `localStorage` state with one-click Markdown (`.md`) notebook export and JSON progress backup/restore.

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start the Vite development server
- `npm test` — Run curriculum & progress logic tests (`vitest run`)
- `npm run build` — Type-check and build the production bundle (`tsc -b && vite build`)

## Rules of Engagement

All labs and red-teaming exercises in this curriculum are strictly educational and scoped to **your own Developer Edition / sandbox org or local mock agents**, using synthetic data only and local/self-controlled listeners.
