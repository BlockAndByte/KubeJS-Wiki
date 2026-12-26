---
title: Configure a point of interest
topic_id: core.startup.point-of-interest-type-limits
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.point-of-interest-type-limits.example
section: Startup scripts
related:
  - core.startup.villager-profession-sound
  - core.startup.point-of-interest-type-states
  - core.startup.villager-profession-id
  - core.startup.villager-profession-tag
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'point_of_interest_type'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).block(block).maxTickets(count).validRange(range)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:point_of_interest_type_limits'` | Registry name for the new entry. |
| `block` | `'minecraft:diamond_block'` | Block to use. |
| `count` | `4` | Number of tickets available at the point of interest. |
| `range` | `7` | Range around the point of interest considered valid. |

`maxTickets(count)` sets ticket capacity. `validRange(range)` sets a separate distance value.

## Example

```javascript
// Target the point_of_interest_type registry and use the callback to register entries.
StartupEvents.registry('point_of_interest_type', event => {
	// Register kubejs:point_of_interest_type_limits with the settings below.
	event
		.create('kubejs:point_of_interest_type_limits')
		.block('minecraft:diamond_block')
		.maxTickets(4)
		.validRange(7)
})
```

## What it does

The diamond block point of interest reports four tickets and a valid range of seven.
