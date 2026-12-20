---
title: "Set and spend skill points"
topic_id: addon.pufferfishskillsjs.garden-points
kind: reference
addon_id: pufferfishskillsjs
section: Addons
---

Requires [Pufferfish Skills JS 1.3.0](https://www.curseforge.com/minecraft/mc-mods/pufferfishskillsjs/files/9453189).

## What it does

A category must exist in the skill tree. The test used a [custom skill tree](https://puffish.net/skillsmod/docs/creators/tutorials/creating-skill-trees) with one root skill. Setting 4 points with `PufferfishSkills.setPoints` and adding 2 gave 6. The silent forms set 5 and added 2 for a total of 7. Unlocking the root spent one point. Locking the skill and the category cleared both unlock flags.
