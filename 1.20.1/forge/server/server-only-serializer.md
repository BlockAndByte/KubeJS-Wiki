---
title: "Use vanilla crafting serializers in server-only mode"
topic_id: core.server.server-only-serializer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-only-serializer.example1
---

Save this in `kubejs/server_scripts/server-only-serializer.js`. Start the server.

## Syntax

`serverOnly=true`

Set this option in `kubejs/config/common.properties` before starting the dedicated server. The script replaces the two recipes. It does not change the setting.

## Example

```javascript
// Replace two vanilla recipes during recipe loading.
ServerEvents.recipes(event=>{
	// Remove the original diamond pickaxe recipe by ID.
	event.remove({id:'minecraft:diamond_pickaxe'})
	// Set the pickaxe output, the three grid rows and the diamond and stick keys.
	event.shaped('minecraft:diamond_pickaxe',[
		'DDD',
		' S ',
		' S '
	],{D:'minecraft:diamond',S:'minecraft:stick'}).id('minecraft:diamond_pickaxe')
	// Remove the original birch planks recipe by ID.
	event.remove({id:'minecraft:birch_planks'})
	// Make four planks from one birch log tag ingredient and retain the group and ID.
	event.shapeless('4x minecraft:birch_planks',['#minecraft:birch_logs']).group('planks').id('minecraft:birch_planks')
})
```

## What it does

With `serverOnly=true` in `kubejs/config/common.properties`, the shaped pickaxe used `minecraft:crafting_shaped` and the birch planks used `minecraft:crafting_shapeless`. The KubeJS crafting serializers were absent. This check used a fresh dedicated world.
