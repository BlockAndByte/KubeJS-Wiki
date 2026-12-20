---
title: "Stop later advancement listeners"
topic_id: core.server.cancel-advancement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-advancement.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/cancel-advancement.js`

```javascript
// Stop later advancement listeners.
let block = true
let events = []
// The first argument selects the advancement. The function handles matching events.
PlayerEvents.advancement('minecraft:story/root', e => {
	events.push('grant')
	if (block) e.cancel()
})
// The first argument selects the advancement. The function handles matching events.
PlayerEvents.advancement('minecraft:story/root', e => events.push('second'))
```

## What it does

Canceling PlayerEvents.advancement skipped the second listener for the story root. The player still earned the advancement. To take it away, revoke it explicitly.
