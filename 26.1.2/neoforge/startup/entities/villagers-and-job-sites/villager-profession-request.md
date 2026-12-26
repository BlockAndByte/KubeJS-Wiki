---
title: Set villager requested items
topic_id: core.startup.villager-profession-request
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-profession-request.example
section: Startup scripts
related:
  - core.startup.villager-profession-tag
  - core.startup.villager-profession-secondary
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'villager_profession'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).poiType(id).requestedItems(items)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:villager_profession_request'` | Registry name for the new entry. |
| `poiType.id` | `'minecraft:farmer'` | Identifies the entry. |
| `items` | `['minecraft:carrot']` | Items requested by villagers in this profession. |

`requestedItems(items)` sets the profession’s list of requested items. It does not define a trade.

## Example

```javascript
// Target the villager_profession registry and use the callback to register entries.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_request with the settings below.
	event
		.create('kubejs:villager_profession_request')
		.poiType('minecraft:farmer')
		.requestedItems(['minecraft:carrot'])
})
```

## What it does

The profession’s requested item list contains the vanilla carrot.
