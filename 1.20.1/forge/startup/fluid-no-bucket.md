---
title: "Omit a fluid bucket and block"
topic_id: core.startup.fluid-no-bucket
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-no-bucket.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/fluid-no-bucket.js`

Run only one syrup registration example at a time. They reuse the same fluid ID.

## Syntax

`event.create(id).density(value).noBucket().noBlock()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'light'` | Registry name for the new entry. |
| `value` | `-100` | Sets the fluid density. |

`event.create(id).gaseous().noBlock().noBucket()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'mist'` | Registry name for the new entry. |

`.noBucket()` skips bucket registration. The example separately calls `.noBlock()` to omit the block.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('fluid', event => {
	event
		.create('syrup')
		.density(1400)
		.temperature(355)
		.viscosity(2300)
		.luminosity(7)
		.rarity('rare')
		.tag('kubejs:liquids')
	// Give light a negative density and omit its bucket and block.
	event.create('light').density(-100).noBucket().noBlock()
	// Register gaseous mist without a block or bucket.
	event.create('mist').gaseous().noBlock().noBucket()
})
```

## What it does

Creating mist with `.noBlock().noBucket()` skipped both the block and bucket. The flowing variant still existed.
