---
title: "Look up fluid amount constants"
topic_id: core.server.fluid-amount-constants
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-amount-constants.example1
---

Save this in `kubejs/server_scripts/fluid-amount-constants.js` and start the server or reopen the world.

## Syntax

Read `FluidAmounts.BUCKET`, `FluidAmounts.BOTTLE` and `FluidAmounts.INGOT` in millibuckets.

## Example

```javascript
// Look up fluid amount constants.
ServerEvents.loaded(event => {
	console.info('Bucket: ' + FluidAmounts.BUCKET)
	console.info('Bottle: ' + FluidAmounts.BOTTLE)
	console.info('Ingot: ' + FluidAmounts.INGOT)
})
```

## What it does

The server log shows the following values.

- `Bucket: 1000`
- `Bottle: 250`
- `Ingot: 90`
