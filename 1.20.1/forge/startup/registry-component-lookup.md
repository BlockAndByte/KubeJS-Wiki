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

`kubejs/startup_scripts/registry-component-lookup.js`

## Syntax

`c.registryObject({ registry: id })`

Compare the last two values on the `enum` line. They check whether the registry selected by ID matches the registries selected by object and key.

## Example

```javascript
// Select a recipe component registry.
StartupEvents.recipeSchemaRegistry(event=>{
	// Access the recipe component factories.
	const c=event.components
	// Choose directions for the enum comparison.
	const dir=c['enum']({'class':'net.minecraft.core.Direction'})
	// Select a recipe component registry.
	const north=dir.read(null,'north')
	// Select the item registry by ID.
	const first=c.registryObject({registry:'minecraft:item'}).registry()
	// Reuse the registry object.
	const second=c.registryObject({registry:first}).registry()
	// Pass its key instead.
	const third=c.registryObject({registry:first.key}).registry()
	// Select a recipe component registry.
	console.info('enum '+[dir.toStringFunc().apply(north),dir.toEnumFunc().apply(dir.enumType(),'north')===north,first===second,first===third].join('/'))
	// Load the type description contexts.
	const D=Java.loadClass('dev.latvian.mods.kubejs.typings.desc.DescriptionContext')
	// Inspect the Java class of a stick stack.
	const type=Item.of('minecraft:stick').getClass()
	global.typesChecked=[D.DISPLAY.typeName(type),D.DEFAULT.typeName(type),D.DISPLAY.javaType(type).build(),D.DEFAULT.javaType(null).build(),c.bool().constructorDescription(D.DEFAULT).build()].join('/')
})
```

## What it does

registryObject accepted a registry ID, RegistryInfo object or registry key in its registry option. All three forms resolved to the item registry.
