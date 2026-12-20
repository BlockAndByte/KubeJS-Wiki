---
title: "Cast a self-healing spell"
topic_id: addon.arsjs.self-heal
kind: reference
addon_id: arsjs
section: Addons
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

## What it does

Use the glyph IDs `ars_nouveau:glyph_self` and `ars_nouveau:glyph_heal` in that order. Building the spell from a list and adding its parts individually gave the same positive cost. Casting with mana consumption disabled increased the player’s health from eight points.

The default spellbook slot and explicit slot 1 both accepted a spell. `ArsSpell.hasCaster` returned true for a vanilla book as well as a novice spellbook, and false for an empty stack.
