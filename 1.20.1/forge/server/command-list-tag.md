---
title: "List tags and their contents"
topic_id: core.server.command-list-tag
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-list-tag.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-list-tag.js`

The timed example needs a connected player when the command runs. You can also run the command directly from in-game chat.

## Syntax

`ClientEvents.tick(callback)`

Runs on each client tick.

`Client.player.connection.sendCommand('kjs ' + s)`

## Example

```javascript
// List tags and their contents.
let ticks = 0
// Send the scheduled command from the connected client.
ClientEvents.tick(event => {
	ticks++
	var cmd = s => Client.player.connection.sendCommand('kjs ' + s)

	if (ticks === 47) cmd('list_tag fluid')
	if (ticks === 59) cmd('list_tag fluid minecraft:water')
})
```

## What it does

`/kjs list_tag fluid` listed fluid tags. `/kjs list_tag fluid minecraft:water` showed two entries, water and flowing water.
