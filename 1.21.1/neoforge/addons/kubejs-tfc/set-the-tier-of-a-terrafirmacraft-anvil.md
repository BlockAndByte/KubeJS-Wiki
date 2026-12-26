---
title: "Set the tier of a TerraFirmaCraft anvil"
topic_id: addon.kubejs-tfc.set-the-tier-of-a-terrafirmacraft-anvil
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.set-the-tier-of-a-terrafirmacraft-anvil.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_set-the-tier-of-a-terrafirmacraft-anvil.js`. Restart Minecraft.

## Syntax

`event.create(id, type).tier(number)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:bench_anvil'` | Registry name for the new entry. |
| `type` | `'tfc:anvil'` | Selects the builder type. |
| `number` | `2` | Working tier assigned to the anvil. |

`tier(number)` supplies the anvil tier.

## Example

```javascript
// Register a tier-two anvil.
StartupEvents.registry('block', event => {
	// Supply the new block ID and the TerraFirmaCraft anvil builder.
	event.create('kubejs:bench_anvil', 'tfc:anvil').tier(2)
})
```

## What it does

The registered anvil reported tier 2. A second anvil configured for tier 4 returned 4. This checks the block property without forging an item.
