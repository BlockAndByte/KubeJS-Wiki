---
title: "Set a falling block's dust color"
topic_id: core.startup.dust-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.dust-color.example1
---

Save this in `kubejs/startup_scripts/dust-color.js`. Restart the server.

## Syntax

`event.create(id, type).dustColor(dustColor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'powder'` | The registry name for the new entry. |
| `type` | `'falling'` | Selects the builder type. |
| `dustColor` | `0xff0000` | Colour of the particles released as the block falls. |

## Example

```javascript
// Register blocks in the block registry.
StartupEvents.registry('block',event=>{
	// Pass the block ID and falling type, then select red dust.
	event.create('powder','falling').dustColor(0xff0000)
})
```

### Example with optional settings

Replace `event.create('powder','falling')` with the following expression. Keep the rest of the chain in place.

`event.create('powder','falling').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The block returned red as its dust color. The check read the color value directly.
