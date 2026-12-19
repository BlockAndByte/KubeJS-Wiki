---
title: "Find the related fluid builders"
topic_id: core.startup.fluid-builder-links
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-builder-links.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/fluid-builder-links.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('fluid', event => {
	global.syrupBuilder = event.create('syrup')
	global.vaporBuilder = event.create('vapor').gaseous().noBlock().noBucket()
})
```

## What it does

The syrup builder exposed `flowingFluid`, `block` and `bucketItem` for flowing syrup, the syrup block and the syrup bucket. The flowing and bucket builders both referenced the original builder. Repeated access to `createAttributes()` returned the stored attributes.
