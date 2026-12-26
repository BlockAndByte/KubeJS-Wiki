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

`kubejs/server_scripts/read-advancement.js`

## Syntax

`PlayerEvents.advancement(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:story/root'` | Advancement that must be earned to trigger the callback. |
| `callback` | `event => { … }` | Runs when `PlayerEvents.advancement` fires. |

`event.advancement.id()`

## Example

```javascript
// The first argument selects the advancement. The function handles matching events.
PlayerEvents.advancement('minecraft:story/root', event =>
	console.info('root ' + event.advancement.id())
)
```

## What it does

Use `event.advancement.id()` in the advancement callback. Granting the root story advancement returned `minecraft:story/root`. Reading `id` without parentheses returned a function. Call `event.advancement.id()` to read the ID. Reading `id` without parentheses returned the function itself.
