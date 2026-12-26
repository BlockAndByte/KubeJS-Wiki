---
title: "Read mining experience"
topic_id: addon.pmmo-js.mining
kind: guide
addon_id: pmmo-js
section: Addons
folders:
  - server_scripts
examples:
  - addon.pmmo-js.mining.example1
---

Requires [PMMO JS 0.5.2](https://www.curseforge.com/minecraft/mc-mods/pmmo-js/files/7993300).

`kubejs/server_scripts/pmmo-js_mining.js`

## Syntax

`SkillHelper.getXp(player, skill)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `skill` | `'mining'` | Skill whose accumulated experience is requested. |

`SkillHelper.getXp(player, skill)` reads the joining player’s experience for `mining`.

## Example

```javascript
// Read the player's mining experience on login.
PlayerEvents.loggedIn(event => {
	// Pass the joining player and the mining skill ID.
	console.info(SkillHelper.getXp(event.player, 'mining'))
})
```

## What it does

The example reads the joining player’s mining XP. A fresh player returned zero.
