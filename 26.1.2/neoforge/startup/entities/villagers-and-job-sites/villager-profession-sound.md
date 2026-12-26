---
title: Choose a villager work sound
topic_id: core.startup.villager-profession-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-profession-sound.example
section: Startup scripts
related:
  - core.startup.point-of-interest-type-states
  - core.startup.point-of-interest-type-limits
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'villager_profession'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).poiType(id).workSound(soundId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:villager_profession_sound'` | Registry name for the new entry. |
| `poiType.id` | `'minecraft:farmer'` | Identifies the entry. |
| `soundId` | `'minecraft:block.anvil.use'` | Sound event used when the villager works. |

`workSound(soundId)` selects a registered work sound. The check reads the profession setting.

## Example

```javascript
// Target the villager_profession registry and use the callback to register entries.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_sound with the settings below.
	event
		.create('kubejs:villager_profession_sound')
		.poiType('minecraft:farmer')
		.workSound('minecraft:block.anvil.use')
})
```

## What it does

The profession uses the `minecraft:block.anvil.use` sound event for work.
