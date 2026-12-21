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

`kubejs/startup_scripts/schema-tag.js`

## Syntax

`comp.read(null, '#' + id)`

The local helper prefixes the ID before reading it. Each result on the `tags` line combines the write and priority checks.

## Example

```javascript
// Read and write tag identifiers.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c=event.components
	function test(comp,id){
		// Read and write tag identifiers.
		const value=comp.read(null,'#'+id)
		// Read and write tag identifiers.
		return String(comp.write(null,value).asString)===id&&comp.hasPriority(null,'#'+id)&&!comp.hasPriority(null,id)
	}
	// Read and write tag identifiers.
	console.info('tags '+[test(c.blockTag(),'minecraft:logs'),test(c.itemTag(),'minecraft:planks'),test(c.fluidTag(),'minecraft:water'),test(c.entityTypeTag(),'minecraft:skeletons'),test(c.biomeTag(),'minecraft:is_forest'),test(c.tag({registry:'minecraft:item'}),'minecraft:planks')].join('/'))
	// Use the Minecraft item registry to resolve the apple ID.
	const reg=c.registryObject({registry:'minecraft:item'})
	// Use directions as the allowed enum values.
	const direction=c['enum']({'class':'net.minecraft.core.Direction'})
	// Read and write tag identifiers.
	console.info('registry '+[reg.write(null,reg.read(null,'minecraft:apple')).asString,direction.write(null,direction.read(null,'north')).asString].join('/'))
})
```

## What it does

The block, item, fluid, entity type and biome tag components accepted IDs prefixed with `#` and wrote the ID without that prefix. Their priority checks distinguished a tag from a plain ID. A custom tag component targeting the item registry did the same.
