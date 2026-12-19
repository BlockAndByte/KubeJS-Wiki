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

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('fluid', event => {
	global.syrupBuilder = event.create('syrup')
	global.vaporBuilder = event.create('vapor').gaseous().noBlock().noBucket()
})
```

## What it does

Calling `gaseous().noBlock().noBucket()` left the flowing fluid builder available while `block` and `bucketItem` were null. Reading `isGaseous` directly from the builder returned undefined for both fluids.
