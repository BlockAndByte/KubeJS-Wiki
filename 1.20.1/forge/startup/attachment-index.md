---
title: "Read an attachment holder index"
topic_id: core.startup.attachment-index
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attachment-index.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/attachment-index.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	event.create('registered_token')
	const T = Java.loadClass('dev.latvian.mods.kubejs.block.entity.BlockEntityAttachmentType')
	const H = Java.loadClass(
		'dev.latvian.mods.kubejs.block.entity.BlockEntityAttachmentHolder'
	)
	const factory = T.ALL.get().get('inventory').factory().apply({ width: 2, height: 1 })
	// Read an attachment holder index.
	const holder = new H(3, factory)
	console.info(
		'CORE1201 holder ' +
			[holder.index(), String(holder), holder.factory() === factory].join('/') +
			' END'
	)
})
```

## What it does

A `BlockEntityAttachmentHolder` constructed with index 3 and an inventory factory returned 3 from `index()` and the same factory from `factory()`. Its string form was `attachment_3`. This check constructed a holder separately from block placement.
