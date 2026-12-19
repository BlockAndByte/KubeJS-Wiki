---
title: "Select a recipe component registry"
topic_id: core.startup.registry-component-lookup
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.registry-component-lookup.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/registry-component-lookup.js`

```javascript
// Select a recipe component registry.
StartupEvents.recipeSchemaRegistry(event=>{
	const c=event.components
	const dir=c['enum']({'class':'net.minecraft.core.Direction'})
	// Select a recipe component registry.
	const north=dir.read(null,'north')
	const first=c.registryObject({registry:'minecraft:item'}).registry()
	const second=c.registryObject({registry:first}).registry()
	const third=c.registryObject({registry:first.key}).registry()
	// Select a recipe component registry.
	console.info('CORE1201 enum '+[dir.toStringFunc().apply(north),dir.toEnumFunc().apply(dir.enumType(),'north')===north,first===second,first===third].join('/')+' END')
	const D=Java.loadClass('dev.latvian.mods.kubejs.typings.desc.DescriptionContext')
	const type=Item.of('minecraft:stick').getClass()
	global.typesChecked=[D.DISPLAY.typeName(type),D.DEFAULT.typeName(type),D.DISPLAY.javaType(type).build(),D.DEFAULT.javaType(null).build(),c.bool().constructorDescription(D.DEFAULT).build()].join('/')
})
```

## What it does

registryObject accepted a registry ID, RegistryInfo object or registry key in its registry option. All three forms resolved to the item registry.
