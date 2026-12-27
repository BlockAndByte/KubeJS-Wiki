---
title: "Find the related fluid builders"
topic_id: core.startup.fluid-builder-links
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-builder-links.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/fluid-builder-links.js`

Run only one syrup registration example at a time. They reuse the same fluid ID.

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'syrup'` | Registry name for the new entry. |

`event.create(id).gaseous().noBlock().noBucket()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'vapor'` | Registry name for the new entry. |

`event.create(id)` returns a builder. The script saves the two builders on `global` for inspection. It does not print their fields.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('fluid', event => {
	global.syrupBuilder = event.create('syrup')
	global.vaporBuilder = event.create('vapor').gaseous().noBlock().noBucket()
})
```

### Example with optional settings

Replace `event.create('syrup')` with the following expression. Keep the rest of the chain in place.

`event.create('syrup').density(1400).temperature(355).viscosity(2300)`

- `.density(1400)` Sets fluid density to 1,400.
- `.temperature(355)` Sets fluid temperature to 355.
- `.viscosity(2300)` Sets fluid viscosity to 2,300.

## What it does

The syrup builder exposed `flowingFluid`, `block` and `bucketItem` for flowing syrup, the syrup block and the syrup bucket. The flowing and bucket builders both referenced the original builder. Repeated access to `createAttributes()` returned the stored attributes. A separate FluidBuilder created with the same ID was a distinct object with the same fluid registry type. With automatic bucket creation disabled, a separately registered `FluidBucketItemBuilder` produced a bucket pointing to the source fluid. The bucket builder generated an item model under `models/item/spring_water_bucket.json` in the test namespace. The flowing variant used the flowing_ prefix. The block kept the original fluid ID, generated a particle texture and rejected a block item callback.
