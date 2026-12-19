---
title: "Identify a builder\u2019s registry"
topic_id: core.startup.builder-registry-type
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.builder-registry-type.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/builder-registry-type.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	global.entryItem = event.create('woven_thread')
})
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	global.entryBlock = event.create('woven_bricks').item(i => {
		global.entryBlockItem = i
	})
})
```

## What it does

`builder.registryType.key.location()` identified the block as `minecraft:block` and its held item as `minecraft:item`. Both used the `block` translation group.
