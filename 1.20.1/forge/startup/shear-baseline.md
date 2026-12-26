---
title: "Set the speed baseline of shears"
topic_id: core.startup.shear-baseline
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.shear-baseline.example1
---

Save this in `kubejs/startup_scripts/shear-baseline.js`. Restart the server.

## Syntax

`event.create(id, type).speedBaseline(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'scissors'` | Registry name for the new entry. |
| `type` | `'shears'` | Selects the builder type. |
| `value` | `10` | Starting speed before modifiers. |

`.speedBaseline(value)` sets the reference speed. Compare the per-block results below.

## Example

```javascript
// Pass the item registry and registration callback.
StartupEvents.registry('item',event=>{
	// Pass the scissors ID and shears builder type, then set the baseline to ten.
	event.create('scissors','shears').speedBaseline(10)
})
```

## What it does

With a baseline of 10 the custom shears returned a mining speed of 10 for wool, 30 for cobwebs, 4 for vines and glow lichen and 15 for oak leaves.
