---
title: Choose point of interest states
topic_id: core.startup.point-of-interest-type-states
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.point-of-interest-type-states.example
section: Startup scripts
related:
  - core.startup.villager-profession-sound
  - core.startup.point-of-interest-type-limits
  - core.startup.villager-profession-id
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'point_of_interest_type'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blocks(states)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:point_of_interest_type_states'` | Registry name for the new entry. |
| `states` | `[Block.getBlock('minecraft:emerald_block').defaultBlockState()]` | Block states that qualify as this point of interest. |

`Block.getBlock(value).defaultBlockState()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:emerald_block'` | Block identifier to resolve before reading its properties. |

`blocks(states)` accepts a list of block states. The example supplies just the default state.

## Example

```javascript
// Target the point_of_interest_type registry and use the callback to register entries.
StartupEvents.registry('point_of_interest_type', event => {
	// Register kubejs:point_of_interest_type_states with the settings below.
	event
		.create('kubejs:point_of_interest_type_states')
		.blocks([Block.getBlock('minecraft:emerald_block').defaultBlockState()])
})
```

## What it does

The registered point of interest matches exactly one state, the default state of an emerald block.
