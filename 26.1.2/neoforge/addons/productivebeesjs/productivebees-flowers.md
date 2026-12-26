---
title: Add flower choices for diamond bees
topic_id: addon.productivebeesjs.productivebees-flowers
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-flowers.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Register extra flower rules for a specific bee. An entity rule checks the kind of animal. It does not turn that animal into a block.

## Syntax

`ProductiveBeesEvents.registerCustomFlowers(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ProductiveBeesEvents.registerCustomFlowers` fires. |

`event.addBlock(block, temperature)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `bee` | Block to use. |
| `temperature` | `'#minecraft:wool'` | Temperature assigned to the heat source. |

In `ProductiveBeesEvents.registerCustomFlowers`, each helper takes the bee ID first. Pass a block tag to `addBlock` or an item, fluid or entity ID to its corresponding helper.

## Example

```javascript
// Give diamond bees more flower choices.
ProductiveBeesEvents.registerCustomFlowers(event => {
	// Apply these rules only to the diamond bee.
	const bee = 'productivebees:gems/diamond'

	// Accept wool blocks and apples.
	// Bee ID, block or tag.
	event.addBlock(bee, '#minecraft:wool')
	// Bee ID, item or tag.
	event.addItem(bee, 'minecraft:apple')

	// Accept water and pigs as additional sources.
	// Bee ID, fluid.
	event.addFluid(bee, 'minecraft:water')
	// Bee ID, entity type.
	event.addEntity(bee, 'minecraft:pig')
})
```

## What it does

Diamond bees accepted wool and water in block checks and apples in item checks. The apple rule did not apply to emerald bees. The entity rule matched a pig and rejected a cow.
