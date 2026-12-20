---
title: "Resolve a spell on a target"
topic_id: addon.arsjs.target-spell
kind: reference
addon_id: arsjs
section: Addons
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

## What it does

Passing the caster, a pig and a Touch → Harm spell to `ArsSpell.resolveOnEntity` reduced the pig’s health. Passing the level, caster, block position and a Touch → Break spell to `resolveOnBlock` replaced dirt with air. The two-argument `cast` also healed the caster with Self → Heal.
