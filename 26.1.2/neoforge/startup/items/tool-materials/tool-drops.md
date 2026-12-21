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
  - core.startup.register-a-tool-tier
  - core.startup.tool-repair
  - core.startup.tool-enchantability
  - core.startup.tool-mining
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Use `.modifyTier(callback)` on this item builder. The callback calls `tier.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')` before registration.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`tier.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')`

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
