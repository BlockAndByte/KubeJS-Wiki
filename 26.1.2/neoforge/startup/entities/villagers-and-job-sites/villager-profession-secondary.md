---
title: Set a secondary villager job site
topic_id: core.startup.villager-profession-secondary
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-profession-secondary.example
section: Startup scripts
related:
  - core.startup.villager-profession-id
  - core.startup.villager-profession-tag
  - core.startup.villager-profession-request
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'villager_profession'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).poiType(id).secondaryPoi(blocks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:villager_profession_secondary'` | Registry name for the new entry. |
| `poiType.id` | `'minecraft:farmer'` | Identifies the entry. |
| `blocks` | `['minecraft:hay_block']` | Blocks treated as secondary job sites. |

`secondaryPoi(blocks)` lists secondary site blocks. The primary site is set separately.

## Example

```javascript
// Target the villager_profession registry and use the callback to register entries.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_secondary with the settings below.
	event
		.create('kubejs:villager_profession_secondary')
		.poiType('minecraft:farmer')
		.secondaryPoi(['minecraft:hay_block'])
})
```

## What it does

The profession’s secondary job site set contains a hay bale.
