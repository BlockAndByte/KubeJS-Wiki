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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/painter-all.js`

```javascript
// Update every Painter object.
let age=0
ClientEvents.tick(event=>{
	age++
	if(age===25){
		// Update every Painter object.
		var v=Painter.unitOf(console,6)
		// Update every Painter object.
		Painter.setVariable('$audit',v)
		// Update every Painter object.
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

With one label on screen, `Painter.paint({'*': {x: 11}})` changed its X position to 11. The asterisk targets every object in that Painter storage.
