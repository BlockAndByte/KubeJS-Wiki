---
title: "Check which fluid builders remain"
topic_id: core.startup.fluid-optional-builders
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-optional-builders.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/fluid-optional-builders.js`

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

Calling `gaseous().noBlock().noBucket()` left the flowing fluid builder available while `block` and `bucketItem` were null. Reading `isGaseous` directly from the builder returned undefined for both fluids.
