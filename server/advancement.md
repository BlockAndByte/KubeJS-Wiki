---
layout: wiki
title: "Log a player advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle PlayerEvents.advancement with the callback below.
PlayerEvents.advancement(event => {
	console.info(
		'advancement ' + event.player.getName().getString() + ' ' + event.getAdvancement().id
	)
})
```

## What it does

Prints the player name and advancement ID. Earning the vanilla husbandry root logged `minecraft:husbandry/root`. Read `id` as a property.
