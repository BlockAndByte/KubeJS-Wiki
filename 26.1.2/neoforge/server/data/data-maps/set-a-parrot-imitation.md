---
title: Set a parrot imitation
topic_id: core.server.set-a-parrot-imitation
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-parrot-imitation.example
section: Server scripts
related:
  - core.server.set-a-copper-waxing-target
  - core.server.set-dungeon-spawner-weight
  - core.server.set-a-raid-hero-gift
  - core.server.set-a-vibration-frequency
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Set parrot imitation using the values below.
	// Type, sound.
	event.setParrotImitation('minecraft:pig', 'minecraft:entity.zombie.ambient')
})
```

## What it does

Uses the zombie ambient sound for the pig’s parrot-imitation entry.
