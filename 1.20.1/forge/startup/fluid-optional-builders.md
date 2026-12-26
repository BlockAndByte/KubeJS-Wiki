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

## What it does

Calling `gaseous().noBlock().noBucket()` left the flowing fluid builder available while `block` and `bucketItem` were null. Reading `isGaseous` directly from the builder returned undefined for both fluids.
