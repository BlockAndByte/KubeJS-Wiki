---
title: "Update every Painter object"
topic_id: core.client.painter-all
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-all.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/painter-all.js`

The final update moves every Painter object to X = 11.

Run this example separately from other Painter examples. `Painter.clear()` removes their objects too. A later lookup by another tick handler can then return `null`.

## Syntax

`Painter.paint(paint)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `paint` | `{'$':{'$audit':7},label:{type:'text',text:'Count',x:'$audit * 2',y:8}}` | Painter entries and properties to update. |

The wildcard update changes X for every object.

## Example

```javascript
// Update every Painter object.
let age=0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event=>{
	age++
	if(age===25){
		// Update every Painter object.
		var v=Painter.unitOf(console,6)
		// Update every Painter object.
		Painter.setVariable('$audit',v)
		// Update every Painter object.
		var expr=Painter.unitOf(console,'$audit * 2')
		console.info('variables '+[v.getInt(Painter),Painter.variables.get('$audit').getInt(Painter),expr.getInt(Painter)].join('/'))
		Painter.paint({'$':{'$audit':7},label:{type:'text',text:'Count',x:'$audit * 2',y:8}})
	}
	if(age===45){
		var obj=Painter.getObject('label')
		console.info('label '+[obj.x.getInt(Painter),obj.y.getInt(Painter)].join('/'))
		Painter.paint({'*':{x:11}})
	}
	if(age===65){
		console.info('changed '+Painter.getObject('label').x.getInt(Painter))
		Painter.clear()
	}
	
})
```

## What it does

With one label on screen, `Painter.paint({'*': {x: 11}})` changed its X position to 11. The asterisk targets every object in that Painter storage.
