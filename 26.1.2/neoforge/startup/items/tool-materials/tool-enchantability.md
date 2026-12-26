---
title: Set tool enchantability
topic_id: core.startup.tool-enchantability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-enchantability.example
section: Startup scripts
related:
  - core.startup.tool-repair
  - core.startup.tool-drops
  - core.startup.tool-mining
  - core.startup.tool-durability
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
| `id` | `'kubejs:tool_enchantability'` | Registry name for the new entry. |
| `type` | `'hoe'` | Selects the builder type. |
| `callback` | `tier => { … }` | Changes the properties of the selected tier. |

`tier.setEnchantmentValue(enchantmentValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enchantmentValue` | `19` | Enchantability assigned to the tool material. |

Use `.modifyTier(callback)` on this item builder. The callback calls `tier.setEnchantmentValue(19)` before registration.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_enchantability with the settings below.
	event
		// ID, builder type.
		.create('kubejs:tool_enchantability', 'hoe')
		.modifyTier(tier => tier.setEnchantmentValue(19))
})
```

## What it does

The hoe’s enchantable component reports a value of 19.
