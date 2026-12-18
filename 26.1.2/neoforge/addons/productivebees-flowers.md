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

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Register extra flower rules for a specific bee. An entity rule checks the kind of animal. It does not turn that animal into a block.

```javascript
// Give diamond bees more flower choices.
ProductiveBeesEvents.registerCustomFlowers(event => {
	// Apply these rules only to the diamond bee.
	const bee = 'productivebees:gems/diamond'

	// Accept wool blocks and apples.
	event.addBlock(bee, '#minecraft:wool')
	event.addItem(bee, 'minecraft:apple')

	// Accept water and pigs as additional sources.
	event.addFluid(bee, 'minecraft:water')
	event.addEntity(bee, 'minecraft:pig')
})
```

## What it does

Diamond bees accepted wool and water in block checks and apples in item checks. The apple rule did not apply to emerald bees. The entity rule matched a pig and rejected a cow.
