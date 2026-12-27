---
title: "Share durability settings between tools"
topic_id: core.startup.share-tier-settings
kind: guide
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
examples:
  - core.startup.share-tier-settings.example1
---

Give two new tools the same durability with a single callback.

Save this in `kubejs/startup_scripts/share-tier-settings.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the item registry. |
| `callback` | `event => { … }` | Receives the registry event during startup. |

`tier.setUses(uses)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `uses` | `1234` | Sets the maximum damage value on each tier. |

`event.create(id, type).modifyTier(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'orchard_hoe'` | Names the new tool. |
| `type` | `'hoe'` | Selects the tool builder. |
| `callback` | `orchard` | Reuses the same durability setting. |

`event.create(id, type).modifyTier(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'orchard_axe'` | Names the new tool. |
| `type` | `'axe'` | Selects the tool builder. |
| `callback` | `orchard` | Reuses the same durability setting. |

## Example

```javascript
// Choose the registry and supply the creation callback.
StartupEvents.registry('item', event => {
  const orchard = tier => tier.setUses(1234)
  // Select the new tool ID and builder, then reuse the durability callback.
  event.create('orchard_hoe', 'hoe').modifyTier(orchard)
  // Select the new tool ID and builder, then reuse the durability callback.
  event.create('orchard_axe', 'axe').modifyTier(orchard)
})
```

### Example with optional settings

Replace `event.create('orchard_axe', 'axe')` with the following expression. Keep the rest of the chain in place.

`event.create('orchard_axe', 'axe').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The hoe and axe each reported a maximum damage of 1,234. This shares the settings between tools without registering a named material.

## Issues

The separate string form `.tier('orchard')` failed during registration on 8.0.9. Use `modifyTier` for these tools.
