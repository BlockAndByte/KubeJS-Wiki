---
title: "Create a lava stack"
topic_id: core.server.fluid-lava
kind: guide
folders:
  - server_scripts
examples:
  - core.server.fluid-lava.example1
---

Save this in `kubejs/server_scripts/fluid-lava.js`. Restart Minecraft and open a world.

## Syntax

`Fluid.lava(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `125` | Amount of fluid to include. |

The amount in millibuckets. Omit it to get 1,000 mB.

## Example

```javascript
// Create a lava stack.
ServerEvents.loaded(event => {
	console.info('fluid-lava ' + Fluid.lava(125).amount)
})
```

## What it does

The new stack contains 125 mB of lava. On server startup the log shows `fluid-lava 125`.
