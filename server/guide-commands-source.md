---
layout: wiki
title: "Read the command source’s player name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
ServerEvents.basicPublicCommand('garden_status', event => {})

ServerEvents.command('garden_status', event => {
  console.info('Read the command sources player name = ' + (event.getParseResults().getContext().getSource().getPlayer().getName().getString()))
})
```

## What it does

Logs the name of the player who ran the command. Run it as a player because this example reads the player object directly.
