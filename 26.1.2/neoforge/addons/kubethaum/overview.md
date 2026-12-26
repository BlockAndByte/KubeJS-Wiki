---
title: KubeThaum
topic_id: addon.kubethaum.overview
kind: addon
addon_id: kubethaum
section: Addons
---

Set research prerequisites, add notes to research pages and change Infernal Furnace bonuses.

## Dependencies

Use KubeJS with Thaumaturge on Minecraft 26.1.2 NeoForge.

## KubeThaum 1.4

With Thaumaturge 1.1.0 and KubeJS 8.0.9, check whether the separate KubeJS Thaumaturge addon is installed. With both addons loaded, `ThaumaturgeEvents.research` fired and `ThaumData` and `ThaumProgress` were available. The following checks used KubeThaum without the companion addon.

- `WandVis.getVis` returned 0 for an empty test stack. `WandVis.setVis` stored 50 centivis for `thaumaturge:aer`. Adding −75 with `WandVis.addVis` stopped at 0.
- `Essentia.crystal('thaumaturge:aer', 3)` returned three crystals. `Essentia.crystalAspect` returned `thaumaturge:aer` for the crystals and `null` for a stick.
- In `ThaumaturgeEvents.spellCast`, `setPower(9)` and `setVisCost(8)` changed the values before casting. `spellCasted` received the focus afterward. In `spellEffect`, `setPower(6)` changed effect power.
- `spellNode` received an empty target list. `scriptedSpell` with the key `'audit'` received power 7 only for the matching key. `spellInscribe` exposed the focus.

The spell checks dispatched events directly. They establish which callbacks received the supplied values. They do not establish the cost or outcome of a complete in-game spell.

## Guides

- [Add an Infernal Furnace bonus](kubethaum-infernal-bonus.md)
- [Check research on a crucible recipe](thaum-gate-copy.md)
- [Keep a positive research gate](thaum-positive.md)
- [Negate a research gate](thaum-negative.md)
- [Require a research entry](thaum-entry.md)
- [Require a specific research stage](kubethaum-gate.md)
- [Select a research stage](thaum-stage.md)
- [Set a stage on a recipe copy](thaum-gate-stage.md)
