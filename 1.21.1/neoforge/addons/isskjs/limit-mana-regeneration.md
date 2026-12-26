---
title: "Limit mana regeneration"
topic_id: addon.isskjs.limit-mana-regeneration
kind: guide
addon_id: isskjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.isskjs.limit-mana-regeneration.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/server_scripts/isskjs_limit-mana-regeneration.js`. Restart Minecraft.

## Syntax

`oldMana` is the value before the change. Set `newMana` to adjust an incoming increase.

## Example

```javascript
// Cap each player's mana regeneration at one point.
ISSEvents.changeMana(event => {
	if (event.newMana <= event.oldMana || event.newMana <= 1) return
	// Limit the increase for this player in their current level.
	if (event.entity == event.player && event.magicData && event.level && event.server && event.registries) {
		event.newMana = 1
	}
})
```

## What it does

After we emptied the player’s mana and waited 86 ticks, the player had one point. This example restricts increases above one point for all players.
