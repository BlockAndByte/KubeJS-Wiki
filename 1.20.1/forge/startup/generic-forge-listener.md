---
title: "Listen for a generic Forge event"
topic_id: core.startup.generic-forge-listener
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.generic-forge-listener.example1
---

Save this in `kubejs/startup_scripts/generic-forge-listener.js`. Restart the server.

## Syntax

`ForgeEvents.onGenericEvent('net.minecraftforge.event.AttachCapabilitiesEvent', 'net.minecraft.world.entity.Entity', event => { … })`

`event.getObject()` Read the entity receiving capabilities.

## Example

```javascript
// Listen for capability attachment, select Entity as the generic type and handle each event.
ForgeEvents.onGenericEvent('net.minecraftforge.event.AttachCapabilitiesEvent','net.minecraft.world.entity.Entity',event=>{
	// Read the entity receiving capabilities.
	const entity=event.getObject()
	// For zombies, write the audit_hook key with its previous value plus one.
	if(entity.type==='minecraft:zombie')entity.persistentData.putInt('audit_hook',entity.persistentData.getInt('audit_hook')+1)
})
```

## What it does

The listener incremented the new zombie's audit_hook tag once. The generic type is Entity, so the callback checks for a zombie before changing its data. Restart the game to register the listener.
