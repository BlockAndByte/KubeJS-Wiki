---
title: "Read an advancement ID"
topic_id: core.server.read-advancement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-advancement.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/read-advancement.js`

```javascript
// Pass the event filter and callback.
PlayerEvents.advancement('minecraft:story/root', event =>
	console.info('CORE1201 root ' + event.advancement.id() + ' END')
)
```

## What it does

Use `event.advancement.id()` in the advancement callback. Granting the root story advancement returned `minecraft:story/root`. Reading `id` without parentheses returned a function. Call `event.advancement.id()` to read the ID. Reading `id` without parentheses returned the function itself.
