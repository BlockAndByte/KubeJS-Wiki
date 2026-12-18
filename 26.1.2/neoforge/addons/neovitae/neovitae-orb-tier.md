---
title: Compare listed orbs with stacks that pass the tier check
topic_id: addon.neovitae.neovitae-orb-tier
kind: guide
addon_id: neovitae
folders:
  - server_scripts
examples:
  - addon.neovitae.neovitae-orb-tier.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare listed blood orbs with the ones accepted by the ingredient.

```javascript
// Run once on the first player tick after the script loads.
let orbtierChecked = false

// Compare listed blood orbs with the ones accepted by the ingredient.
PlayerEvents.tick(event => {
	if (orbtierChecked) return
	orbtierChecked = true
	// Load the tier ingredient exposed by Neo Vitae.
	const Orb = Java.loadClass('com.breakinblocks.neovitae.common.crafting.OrbTierIngredient')
	// Require a tier above the highest available orb.
	const ingredient = new Orb(6)
	// Test each listed orb as an item stack.
	const valid = ingredient.items().filter(entry => ingredient.test(entry.value().defaultInstance))
	console.info('Listed and accepted ' + ingredient.items().count() + '/' + valid.count())
})
```

## What it does

The ingredient lists six orbs at tier six, but none pass its test. At tier five, the only listed orb passes. Use the test to check whether a stack qualifies.

## Orb tier matching

The tier ingredient rejected an Apprentice orb at minimum tier two and accepted a Magician orb. The ingredient belongs to the base mod integration. At tier six the list included six orbs, yet none passed the ingredient test.
