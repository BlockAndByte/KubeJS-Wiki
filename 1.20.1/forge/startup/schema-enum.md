---
title: "Read a direction as an enum"
topic_id: core.startup.schema-enum
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-enum.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-enum.js`

## Syntax

`direction.read(null, 'north')`

Use the Direction enum component. The second value on the `registry` line is the direction written back to JSON.

## Example

```javascript
// Read a direction as an enum.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c=event.components
	function test(comp,id){
		// Read a direction as an enum.
		const value=comp.read(null,'#'+id)
		// Read a direction as an enum.
		return String(comp.write(null,value).asString)===id&&comp.hasPriority(null,'#'+id)&&!comp.hasPriority(null,id)
	}
	// Read a direction as an enum.
	console.info('tags '+[test(c.blockTag(),'minecraft:logs'),test(c.itemTag(),'minecraft:planks'),test(c.fluidTag(),'minecraft:water'),test(c.entityTypeTag(),'minecraft:skeletons'),test(c.biomeTag(),'minecraft:is_forest'),test(c.tag({registry:'minecraft:item'}),'minecraft:planks')].join('/'))
	// Use the Minecraft item registry to resolve the apple ID.
	const reg=c.registryObject({registry:'minecraft:item'})
	// Use directions as the allowed enum values.
	const direction=c['enum']({'class':'net.minecraft.core.Direction'})
	// Read a direction as an enum.
	console.info('registry '+[reg.write(null,reg.read(null,'minecraft:apple')).asString,direction.write(null,direction.read(null,'north')).asString].join('/'))
})
```

## What it does

The component from `event.components['enum']({'class':'net.minecraft.core.Direction'})` read and wrote `north`.
