---
title: "Read persistent data after a restart"
topic_id: core.server.persist-across-restarts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.persist-across-restarts.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/persist-across-restarts.js`

```javascript
// Read persistent data after a restart.
let tick = 0
ServerEvents.tick(event => {
	if (++tick !== 25) return
	const s = event.server
	const l = s.overworld()
	const nether = s.getLevel('minecraft:the_nether')
	console.info('CORE1201 server ' + s.persistentData.getInt('testVisits') + ' END')
	console.info(
		'CORE1201 levels ' +
			l.persistentData.getString('testSite') +
			'/' +
			nether.persistentData.getString('testSite') +
			' END'
	)
	l.entities.forEach(pig => {
		if (pig.type === 'minecraft:pig')
			console.info(
				'CORE1201 pig ' +
					pig.persistentData.getInt('testAge') +
					'/' +
					pig.isNoAi() +
					' END'
			)
	})
})
```

## What it does

Use `server.persistentData` for a shared value and `level.persistentData` for a value specific to a dimension. After a clean shutdown and restart, the server retained the integer 17. The same key on the Overworld and Nether retained two different strings. A saved pig also kept its own integer and its disabled AI setting.
