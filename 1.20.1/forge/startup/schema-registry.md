---
title: "Read an item by registry ID"
topic_id: core.startup.schema-registry
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-registry.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-registry.js`

```javascript
// Read an item by registry ID.
StartupEvents.recipeSchemaRegistry(event => {
	const c=event.components
	function test(comp,id){
		// Read an item by registry ID.
		const value=comp.read(null,'#'+id)
		// Read an item by registry ID.
		return String(comp.write(null,value).asString)===id&&comp.hasPriority(null,'#'+id)&&!comp.hasPriority(null,id)
	}
	// Read an item by registry ID.
	console.info('CORE1201 tags '+[test(c.blockTag(),'minecraft:logs'),test(c.itemTag(),'minecraft:planks'),test(c.fluidTag(),'minecraft:water'),test(c.entityTypeTag(),'minecraft:skeletons'),test(c.biomeTag(),'minecraft:is_forest'),test(c.tag({registry:'minecraft:item'}),'minecraft:planks')].join('/')+' END')
	const reg=c.registryObject({registry:'minecraft:item'})
	const direction=c['enum']({'class':'net.minecraft.core.Direction'})
	// Read an item by registry ID.
	console.info('CORE1201 registry '+[reg.write(null,reg.read(null,'minecraft:apple')).asString,direction.write(null,direction.read(null,'north')).asString].join('/')+' END')
})
```

## What it does

The component from `event.components.registryObject({registry:'minecraft:item'})` preserved `minecraft:apple` when reading and writing the value.
