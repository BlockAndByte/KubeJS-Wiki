---
title: Set a tool repair tag
topic_id: core.startup.tool-repair
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-repair.example
section: Startup scripts
related:
  - core.server.util-tier-speed
  - core.startup.register-a-tool-tier
  - core.startup.tool-drops
  - core.startup.tool-enchantability
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Use `.modifyTier(callback)` on this item builder. The callback calls `tier.setRepairItemsTag('minecraft:planks')` before registration.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`tier.setRepairItemsTag('minecraft:planks')`

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_repair with the settings below.
	event
		// ID, builder type.
		.create('kubejs:tool_repair', 'hoe')
		.modifyTier(tier => tier.setRepairItemsTag('minecraft:planks'))
})
```

## What it does

The hoe’s repair component accepts oak planks through the `minecraft:planks` tag.
