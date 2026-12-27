---
title: Set tool tier durability
topic_id: core.startup.tool-durability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-durability.example
section: Startup scripts
related:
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
| `id` | `'kubejs:tool_durability'` | Registry name for the new entry. |
| `type` | `'hoe'` | Selects the builder type. |
| `callback` | `tier => { … }` | Changes the properties of the selected tier. |

`tier.setUses(uses)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `uses` | `321` | Total durability of the tool. |

Use `.modifyTier(callback)` on this item builder. The callback calls `tier.setUses(321)` before registration.

`tier.setUses(321)` Give the entry its ID first, then select the builder type.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_durability with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_durability', 'hoe').modifyTier(tier => tier.setUses(321))
})
```

### Example with optional settings

Replace `event.create('kubejs:tool_durability', 'hoe')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:tool_durability', 'hoe').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The registered hoe has a maximum damage value of 321.

Here `modifyTier` passes the new tool’s tier to the callback. Set its durability with `tier.setUses(321)`.

## Related tasks

- [Apply the same durability to two tools](share-tier-settings.md)
