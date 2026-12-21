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

`.bucketColor(rgb)` controls the bucket tint independently of the thick fluid texture.

## Example

```javascript
// Choose the fluid registry and provide a callback.
StartupEvents.registry('fluid', event => {
	// Register red sap and override its bucket color with green.
	event.create('sap').thickTexture(0xff0000).bucketColor(0x00ff00)
})
```

## What it does

The thick fluid had a red tint. The bucket's second layer used green and its first layer stayed white.
