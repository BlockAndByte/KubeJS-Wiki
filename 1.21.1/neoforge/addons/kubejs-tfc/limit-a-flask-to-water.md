---
title: "Limit a flask to water"
topic_id: addon.kubejs-tfc.limit-a-flask-to-water
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.limit-a-flask-to-water.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_limit-a-flask-to-water.js`. Restart Minecraft.

## Syntax

`flask.capacity(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `750` | Maximum amount the storage can hold. |

`vial.capacity(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `250` | Maximum amount the storage can hold. |

`flask.allowedFluids(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'minecraft:water'` | Identifies the tag. |

`capacity(amount)` sets the volume in millibuckets. `allowedFluids(tag)` takes a fluid tag without a leading hash.

## Example

```javascript
// Register a water flask and a smaller glass vial.
StartupEvents.registry('item', event => {
	// Set the item ID and use the TFC fluid container builder.
	const flask = event.create('kubejs:water_flask', 'tfc:fluid_container')
	flask.capacity(750)
	flask.allowedFluids('minecraft:water')
	flask.placeInWorld(true)
	flask.placeSourcesSupplier(() => false)
	flask.filledDisplayName('Water flask')
	// Use the bucket as the base and a second texture for the liquid.
	flask.textures('minecraft:item/bucket', 'minecraft:item/water_bucket')
	// Set the second item ID and use the TFC glass bottle builder.
	const vial = event.create('kubejs:sample_vial', 'tfc:glass_bottle')
	vial.capacity(250)
	vial.breakChanceSupplier(() => 0.1)
	vial.texture('minecraft:item/glass_bottle')
})
```

## What it does

The flask accepted water and rejected lava in its fluid filter. Its capacity was 750 mB and the vial held up to 250 mB. A separate `capacitySupplier(() => 250)` failed when reading the capacity because the callback returned a Java Double where an Integer was required. Use `capacity(250)` for a fixed size. Display, break chance and actual pouring were not measured.
