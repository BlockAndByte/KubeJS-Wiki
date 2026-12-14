---
layout: wiki
title: "Read the command parser’s position"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Restart the server, join as a player and run `/garden_status`. Check the server log. Use one command example at a time.

```javascript
ServerEvents.basicPublicCommand('garden_status', event => {})

ServerEvents.command('garden_status', event => {
  console.info('Read the command parsers position (remaining) = ' + (event.getParseResults().getReader().getRemainingLength()))
})

ServerEvents.basicPublicCommand('garden_status', event => {})

ServerEvents.command('garden_status', event => {
  console.info('Read the command parsers position (cursor) = ' + (event.getParseResults().getReader().getCursor()))
})
```

## What it does

The reader has consumed all 13 characters in `garden_status`. It reports zero remaining characters and a cursor position of 13.
