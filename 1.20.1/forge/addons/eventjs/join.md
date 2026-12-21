---
title: "Name pigs when they enter a level"
topic_id: addon.eventjs.join
kind: guide
addon_id: eventjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.eventjs.join.example1
---

Requires [EventJS 1.4.0](https://modrinth.com/mod/eventjs/version/oKpBaHUI).

`kubejs/server_scripts/eventjs_join.js`

## Syntax

`NativeEvents.onEvent(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `JoinLevel` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `NativeEvents.onEvent` fires. |

`Text.of('Truffle')`

## Example

```javascript
// Load the Forge event for entities entering a level.
const JoinLevel = Java.loadClass('net.minecraftforge.event.entity.EntityJoinLevelEvent')
// Listen for the join event and give each pig a name.
NativeEvents.onEvent(JoinLevel, event => {
	if (event.entity.type === 'minecraft:pig') {
		event.entity.customName = Text.of('Truffle')
	}
})
```

## What it does

The Forge listener sets the name Truffle on pigs. A newly summoned cow kept its original name. The listener can also run when an entity rejoins a level.
