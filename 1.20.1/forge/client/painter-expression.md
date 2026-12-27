---
title: "Read a Painter expression"
topic_id: core.client.painter-expression
kind: guide
folders:
  - client_scripts
examples:
  - core.client.painter-expression.example1
---

> Use an isolated test world.

Load this client script before joining the test world.

`kubejs/client_scripts/painter-expression.js`

The final update moves every Painter object to X = 11.

Run this example separately from other Painter examples. `Painter.clear()` removes their objects too. A later lookup by another tick handler can then return `null`.

## Syntax

`Painter.unitOf(console, expression)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `console` | `console` | Logger used when evaluating the expression. |
| `expression` | `6` | Expression to evaluate against the Painter variables. |

Pass the logger and an expression that doubles `$audit`. Evaluate it against Painter.

## Example

```javascript
// Read a Painter expression.
let age=0
// Run the drawing check at the specified client tick.
ClientEvents.tick(event=>{
	age++
	if(age===25){
		// Read a Painter expression.
		var v=Painter.unitOf(console,6)
		// Read a Painter expression.
		Painter.setVariable('$audit',v)
		// Read a Painter expression.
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

The expression `Painter.unitOf(console, '$audit * 2')` evaluated to 12 when the variable held 6. Setting the variable to 7 through the dollar-sign entry in a paint update placed the label at X = 14.
