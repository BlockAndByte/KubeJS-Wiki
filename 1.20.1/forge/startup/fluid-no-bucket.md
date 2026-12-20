---
title: "Omit a fluid bucket and block"
topic_id: core.startup.fluid-no-bucket
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-no-bucket.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/fluid-no-bucket.js`

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('fluid', event => {
	event
		.create('syrup')
		.density(1400)
		.temperature(355)
		.viscosity(2300)
		.luminosity(7)
		.rarity('rare')
		.tag('kubejs:liquids')
	event.create('light').density(-100).noBucket().noBlock()
	event.create('mist').gaseous().noBlock().noBucket()
})
```

## What it does

Creating mist with `.noBlock().noBucket()` skipped both the block and bucket. The flowing variant still existed.
