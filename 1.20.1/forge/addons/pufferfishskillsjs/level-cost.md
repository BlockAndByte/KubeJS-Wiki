---
title: "Read experience costs by level"
topic_id: addon.pufferfishskillsjs.level-cost
kind: reference
addon_id: pufferfishskillsjs
section: Addons
---

Requires [Pufferfish Skills JS 1.3.0](https://www.curseforge.com/minecraft/mc-mods/pufferfishskillsjs/files/9453189).

## What it does

With [experience costs](https://puffish.net/skillsmod/docs/creators/configuration/files/experience) of 10, 20, 30 and 40, index 0 returned 10. At index 2, `getRequiredForLevel` returned 30 and `getRequiredTotalForLevel` returned 60. Setting level 2 and calling `levelUp` left the player at level 3.
