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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painter-expression.js`

```javascript
// Read a Painter expression.
let age=0
ClientEvents.tick(event=>{
	age++
	if(age===25){
		// Read a Painter expression.
		var v=Painter.unitOf(console,6)
		// Read a Painter expression.
		Painter.setVariable('$audit',v)
		// Read a Painter expression.
		var expr=Painter.unitOf(console,'$audit * 2')
		console.info('CORE1201 variables '+[v.getInt(Painter),Painter.variables.get('$audit').getInt(Painter),expr.getInt(Painter)].join('/')+' END')
		Painter.paint({'$':{'$audit':7},label:{type:'text',text:'Count',x:'$audit * 2',y:8}})
	}
	if(age===45){
		var obj=Painter.getObject('label')
		console.info('CORE1201 label '+[obj.x.getInt(Painter),obj.y.getInt(Painter)].join('/')+' END')
		Painter.paint({'*':{x:11}})
	}
	if(age===65){
		console.info('CORE1201 changed '+Painter.getObject('label').x.getInt(Painter)+' END')
		Painter.clear()
	}
	
})
```

## What it does

The expression `Painter.unitOf(console, '$audit * 2')` evaluated to 12 when the variable held 6. Setting the variable to 7 through the dollar-sign entry in a paint update placed the label at X = 14.
