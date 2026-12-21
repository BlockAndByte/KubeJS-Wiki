---
title: "Generate a multipart block state"
topic_id: core.client.multipart-state
kind: guide
folders:
  - client_scripts
examples:
  - core.client.multipart-state.example1
---

Save this in `kubejs/client_scripts/multipart-state.js`. Restart Minecraft.

## Syntax

`state.part(condition, model)` adds a model part. The empty condition always matches. The explicit Java signature selects a callback for the conditional part.

## Example

```javascript
// Generate client assets at high priority.
ClientEvents.highPriorityAssets(event=>{
	// Pass a block ID and a callback to define its parts.
	event.addMultipartBlockState('kubejs:parts',state=>{
		// Use an empty condition to apply the stone model unconditionally.
		state.part('','minecraft:block/stone')
		// Pass both state conditions as one string and a callback that rotates the log model.
		state['part(java.lang.String,java.util.function.Consumer)']('north=true,east=false',part=>part.model('minecraft:block/oak_log').y(90))
	})
})
```

## What it does

The first part always adds stone. The second adds a log rotated 90 degrees around Y when north is true and east is false. Create the part through the generator. Calling `toJson()` on a standalone part failed because the condition was missing. The generator supplied the condition and preserved the model and UV lock.

## Issues

> The short callback form failed to produce the selected log model. Specify the Consumer overload as shown to preserve the model and its rotation.
