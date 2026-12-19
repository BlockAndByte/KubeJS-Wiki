---
title: "Read a mob type ID"
topic_id: core.server.mob-type-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mob-type-id.example1
---

Look for `CORE1201 mob-type-id` in the log.

Save this in `kubejs/server_scripts/mob-type-id.js`. Start the server.

```javascript
// Read a mob type ID.
ServerEvents.loaded(event => {
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const Mob = Java.loadClass('net.minecraft.world.entity.MobType')
	console.info(
		'CORE1201 mob-type-id mob ' +
			[
				H.getMobTypeId(Mob.UNDEAD),
				H.getMobTypeId(Mob.ARTHROPOD),
				H.mobCategoryByName('monster').getName()
			].join('/') +
			' END'
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getMobTypeId()` returned `undead` and `arthropod` for the corresponding vanilla MobType constants. The separate spawn category lookup `Helpers.mobCategoryByName('monster').getName()` returned `monster`.
