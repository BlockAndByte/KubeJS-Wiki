---
title: "Set a Painter variable"
topic_id: core.client.painter-variable
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-variable.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/painter-variable.js`

The final update moves every Painter object to X = 11.

Run this example separately from other Painter examples. `Painter.clear()` removes their objects too. A later lookup by another tick handler can then return `null`.

## Syntax

`Painter.setVariable(name, unit)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'$audit'` | Key used to refer to this variable in later expressions. |
| `unit` | `v` | Value or expression assigned to the variable. |

Store the unit under `$audit` and read it from `Painter.variables`.

## Example

```javascript
// Set a Painter variable.
let age=0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event=>{
	age++
	if(age===25){
		// Set a Painter variable.
		var v=Painter.unitOf(console,6)
		// Set a Painter variable.
		Painter.setVariable('$audit',v)
		// Set a Painter variable.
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

Calling `Painter.setVariable('$audit', Painter.unitOf(console, 6))` made `Painter.variables.get('$audit').getInt(Painter)` return 6.
