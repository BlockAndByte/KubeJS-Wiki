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

`kubejs/startup_scripts/enum-conversion.js`

## Syntax

`dir.read(null, 'north')`

Read the direction name through the enum component. The first two entries on the `enum` line check the name and the round trip.

## Example

```javascript
// Convert a direction to a recipe value.
StartupEvents.recipeSchemaRegistry(event=>{
	// Access the recipe component factories.
	const c=event.components
	// Choose Minecraft directions as the enum type.
	const dir=c['enum']({'class':'net.minecraft.core.Direction'})
	// Convert a direction to a recipe value.
	const north=dir.read(null,'north')
	// Resolve the item registry by ID.
	const first=c.registryObject({registry:'minecraft:item'}).registry()
	// Pass the registry object directly.
	const second=c.registryObject({registry:first}).registry()
	// Look up the same registry by its key.
	const third=c.registryObject({registry:first.key}).registry()
	// Convert a direction to a recipe value.
	console.info('enum '+[dir.toStringFunc().apply(north),dir.toEnumFunc().apply(dir.enumType(),'north')===north,first===second,first===third].join('/'))
	// Load the type description contexts.
	const D=Java.loadClass('dev.latvian.mods.kubejs.typings.desc.DescriptionContext')
	// Use the stick stack class for the type name comparison.
	const type=Item.of('minecraft:stick').getClass()
	global.typesChecked=[D.DISPLAY.typeName(type),D.DEFAULT.typeName(type),D.DISPLAY.javaType(type).build(),D.DEFAULT.javaType(null).build(),c.bool().constructorDescription(D.DEFAULT).build()].join('/')
})
```

## What it does

The direction enum component converted north to its lowercase string and resolved that string back to the original direction.
