---
title: "Restore a fluid entry in JEI"
topic_id: core.client.jei-add-fluids
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-add-fluids.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-add-fluids.js`. Restart Minecraft.

## Syntax

`event.add(fluid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fluid` | `Fluid.of('minecraft:lava')` | Fluid to use. |

`event.add(fluid)` puts a fluid in JEI’s list. Pair this with the hiding example to see lava return.

## Example

```javascript
// Add lava to the JEI fluid list after hiding.
JEIEvents.addFluids(event => {
	// Put lava back in the fluid list.
	event.add(Fluid.of('minecraft:lava'))
})
```

## What it does

Use [the fluid hiding example](jei-hide-fluids.md) first so the effect is visible. JEI had one lava entry before hiding, zero during the add callback and one after registration. The example adds the fluid to JEI’s list.
