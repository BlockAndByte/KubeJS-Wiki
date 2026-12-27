---
title: "Identify a builder\u2019s registry"
topic_id: core.startup.builder-registry-type
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.builder-registry-type.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/builder-registry-type.js`

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'woven_thread'` | Registry name for the new entry. |

`event.create(id).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'woven_bricks'` | Registry name for the new entry. |
| `callback` | `i => { … }` | Configures the item form of the registered block. |

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	global.entryItem = event.create('woven_thread')
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	global.entryBlock = event.create('woven_bricks').item(i => {
		global.entryBlockItem = i
	})
})
```

### Example with optional settings

Replace `event.create('woven_bricks')` with the following expression. Keep the rest of the chain in place.

`event.create('woven_bricks').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

`builder.registryType.key.location()` identified the block as `minecraft:block` and its held item as `minecraft:item`. Both used the `block` translation group. The tested armor, tool, record and smithing template builders reported the item registry. The tested crop, button, fence, slab, stair and wall builders reported the block registry. Creating a builder for inspection is separate from registering content. The builder for a villager profession reported `minecraft:villager_profession`. The villager type builder reported `minecraft:villager_type`. The point of interest builder used `minecraft:point_of_interest_type`. The registered item retained its tag. Passing the built item through `transformObject()` returned that same item.
