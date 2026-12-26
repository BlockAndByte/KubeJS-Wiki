---
title: "Create a water stack"
topic_id: core.server.fluid-water
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-water.example1
---

Save this in `kubejs/server_scripts/fluid-water.js`. Restart Minecraft and open a world.

## Syntax

`Fluid.water(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `250` | Amount of fluid to include. |

The amount in millibuckets. Omit it to get 1,000 mB.

## Example

```javascript
// Create a water stack.
ServerEvents.loaded(event => {
	console.info('fluid-water ' + Fluid.water(250).amount)
})
```

## What it does

The new stack contains 250 mB of water. On server startup the log shows `fluid-water 250`.
