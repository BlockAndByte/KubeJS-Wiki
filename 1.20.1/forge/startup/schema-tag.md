---
title: "Read and write tag identifiers"
topic_id: core.startup.schema-tag
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-tag.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/schema-tag.js`

```javascript
// Read and write tag identifiers.
StartupEvents.recipeSchemaRegistry(event => {
	const c=event.components
	function test(comp,id){
		// Read and write tag identifiers.
		const value=comp.read(null,'#'+id)
		// Read and write tag identifiers.
		return String(comp.write(null,value).asString)===id&&comp.hasPriority(null,'#'+id)&&!comp.hasPriority(null,id)
	}
	// Read and write tag identifiers.
	console.info('CORE1201 tags '+[test(c.blockTag(),'minecraft:logs'),test(c.itemTag(),'minecraft:planks'),test(c.fluidTag(),'minecraft:water'),test(c.entityTypeTag(),'minecraft:skeletons'),test(c.biomeTag(),'minecraft:is_forest'),test(c.tag({registry:'minecraft:item'}),'minecraft:planks')].join('/')+' END')
	const reg=c.registryObject({registry:'minecraft:item'})
	const direction=c['enum']({'class':'net.minecraft.core.Direction'})
	// Read and write tag identifiers.
	console.info('CORE1201 registry '+[reg.write(null,reg.read(null,'minecraft:apple')).asString,direction.write(null,direction.read(null,'north')).asString].join('/')+' END')
})
```

## What it does

The block, item, fluid, entity type and biome tag components accepted IDs prefixed with `#` and wrote the ID without that prefix. Their priority checks distinguished a tag from a plain ID. A custom tag component targeting the item registry did the same.
