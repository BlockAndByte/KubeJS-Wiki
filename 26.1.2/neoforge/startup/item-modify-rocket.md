---
title: Change default firework duration
topic_id: core.startup.item-modify-rocket
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-rocket.example
section: Startup scripts
related:
  - core.startup.change-item-stack-size
  - core.startup.item-modify-key
  - core.startup.item-modify-rarity
  - core.startup.item-modify-food
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:firework_rocket and apply the changes in the callback.
	event.modify('minecraft:firework_rocket', item => {
		item.fireworks = { flight_duration: 2, explosions: [] }
	})
})
```

## What it does

The default firework rocket stores a flight duration of 2.
