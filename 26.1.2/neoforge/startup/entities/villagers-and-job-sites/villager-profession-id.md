---
title: Select a job site by ID
topic_id: core.startup.villager-profession-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-profession-id.example
section: Startup scripts
related:
  - core.startup.point-of-interest-type-states
  - core.startup.point-of-interest-type-limits
  - core.startup.villager-profession-tag
  - core.startup.villager-profession-secondary
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).poiType(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:villager_profession_id'` | Registry name for the new entry. |
| `poiType.id` | `'minecraft:farmer'` | Identifies the entry. |

`poiType(id)` selects one job site type by registry ID.

## Example

```javascript
// Target the villager_profession registry and use the callback to register entries.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_id with the settings below.
	event.create('kubejs:villager_profession_id').poiType('minecraft:farmer')
})
```

## What it does

The predicate accepts `minecraft:farmer` and rejects the librarian and home sites.
