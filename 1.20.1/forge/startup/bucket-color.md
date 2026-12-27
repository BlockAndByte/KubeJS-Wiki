---
title: "Give a bucket its own tint"
topic_id: core.startup.bucket-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.bucket-color.example1
---

Save this in `kubejs/startup_scripts/bucket-color.js`. Restart the server.

## Syntax

`event.create(id).thickTexture(thickTexture).bucketColor(rgb)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sap'` | Registry name for the new entry. |
| `thickTexture` | `0xff0000` | Tint applied to the thick fluid texture. |
| `rgb` | `0x00ff00` | Tint applied to the bucket independently of the fluid texture. |

`.bucketColor(rgb)` controls the bucket tint independently of the thick fluid texture.

## Example

```javascript
// Choose the fluid registry and provide a callback.
StartupEvents.registry('fluid', event => {
	// Register red sap and override its bucket color with green.
	event.create('sap').thickTexture(0xff0000).bucketColor(0x00ff00)
})
```

### Example with optional settings

Replace `event.create('sap')` with the following expression. Keep the rest of the chain in place.

`event.create('sap').density(1400).temperature(355).viscosity(2300)`

- `.density(1400)` Sets fluid density to 1,400.
- `.temperature(355)` Sets fluid temperature to 355.
- `.viscosity(2300)` Sets fluid viscosity to 2,300.

## What it does

The thick fluid had a red tint. The bucket's second layer used green and its first layer stayed white.
