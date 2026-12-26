---
title: Set the incorrect drops tag
topic_id: core.startup.tool-drops
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-drops.example
section: Startup scripts
related:
  - core.startup.tool-repair
  - core.startup.tool-enchantability
  - core.startup.tool-mining
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).modifyTier(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_drops'` | Registry name for the new entry. |
| `type` | `'pickaxe'` | Selects the builder type. |
| `callback` | `tier => { … }` | Changes the properties of the selected tier. |

`tier.setIncorrectBlocksForDropsTag(incorrectBlocksForDropsTag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `incorrectBlocksForDropsTag` | `'minecraft:incorrect_for_wooden_tool'` | Tag of blocks for which this tool tier cannot obtain drops. |

Use `.modifyTier(callback)` on this item builder. The callback calls `tier.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')` before registration.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_drops with the settings below.
	event
		// ID, builder type.
		.create('kubejs:tool_drops', 'pickaxe')
		.modifyTier(tier =>
			tier.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool'))
})
```

## What it does

The pickaxe’s tool rules reference `minecraft:incorrect_for_wooden_tool`.
