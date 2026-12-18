---
layout: wiki
title: "Enable a potion charm"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Prepare a Swiftness charm with Apotheosis installed.

```javascript
// Run after the player enters the world.
PlayerEvents.loggedIn(event => {
	// Create the charm and enable its effect.
	const swiftCharm = ApothAffix.createPotionCharm('minecraft:swiftness')
	ApothAffix.setCharmEnabled(swiftCharm, true)
	console.info('Swiftness enabled ' + ApothAffix.isCharmEnabled(swiftCharm))
})
```

## What it does

The charm records the enabled state. The script does not equip the item or apply a potion to the player.
