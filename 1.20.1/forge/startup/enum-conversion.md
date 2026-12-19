---
title: "Convert a direction to a recipe value"
topic_id: core.startup.enum-conversion
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enum-conversion.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/enum-conversion.js`

```javascript
// Convert a direction to a recipe value.
StartupEvents.recipeSchemaRegistry(event=>{
	const c=event.components
	const dir=c['enum']({'class':'net.minecraft.core.Direction'})
	// Convert a direction to a recipe value.
	const north=dir.read(null,'north')
	const first=c.registryObject({registry:'minecraft:item'}).registry()
	const second=c.registryObject({registry:first}).registry()
	const third=c.registryObject({registry:first.key}).registry()
	// Convert a direction to a recipe value.
	console.info('CORE1201 enum '+[dir.toStringFunc().apply(north),dir.toEnumFunc().apply(dir.enumType(),'north')===north,first===second,first===third].join('/')+' END')
	const D=Java.loadClass('dev.latvian.mods.kubejs.typings.desc.DescriptionContext')
	const type=Item.of('minecraft:stick').getClass()
	global.typesChecked=[D.DISPLAY.typeName(type),D.DEFAULT.typeName(type),D.DISPLAY.javaType(type).build(),D.DEFAULT.javaType(null).build(),c.bool().constructorDescription(D.DEFAULT).build()].join('/')
})
```

## What it does

The direction enum component converted north to its lowercase string and resolved that string back to the original direction.
