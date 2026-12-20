---
title: "Create a data map with a parent"
topic_id: core.server.attached-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attached-map.example1
---

Save this in `kubejs/server_scripts/attached-map.js`. Start the server.

```javascript
// Compare maps after the server loads.
ServerEvents.loaded(event=>{
 // Load the attached data class.
 const D=Java.loadClass('dev.latvian.mods.kubejs.util.AttachedData')
 // Create a pig to use as the parent.
 const p=event.server.overworld().createEntity('minecraft:pig')
 // Give each map the same parent.
 const x=new D(p),y=new D(p)
 // Store the key fruit with value apple.
 x.add('fruit','apple')
 // Compare the maps before the second addition.
 const diff=x.equals(y)
 // Add the same key and value to the other map.
 y.add('fruit','apple')
 // Check the parent, value and comparisons.
 console.info('CORE1201 attached '+[x.getParent()===p,x.get('fruit'),diff,x.equals(y),x.hashCode()===y.hashCode()].join('/')+' END')
})
```

## What it does

The two maps share a pig as their parent. Adding an apple to one map leaves them unequal. Adding the same entry to the other makes them equal. The pig is never spawned. This example creates temporary maps and does not save data to the world. The level’s `data` property matched `getData()`. Its `persistentData` property separately matched `getPersistentData()`.
