---
title: Track a quest opening and closing
topic_id: addon.questjs.questjs-quest
kind: guide
addon_id: questjs
folders:
  - client_scripts
examples:
  - addon.questjs.questjs-quest.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Log which quest event fired and check the object it carries.

## Syntax

`FTBQuestsKubeJSEvents.openQuest(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `FTBQuestsKubeJSEvents.openQuest` fires. |

`FTBQuestsKubeJSEvents.closeQuest(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `FTBQuestsKubeJSEvents.closeQuest` fires. |

Register `FTBQuestsKubeJSEvents.openQuest` and `FTBQuestsKubeJSEvents.closeQuest` on the client. Compare `event.openedObject` or `event.closedObject` with `event.quest` in the corresponding callback.

## Example

```javascript
// Compare the opened object with the quest in this event.
FTBQuestsKubeJSEvents.openQuest(event => {
	console.info('Opened quest ' + (event.openedObject === event.quest))
})

// Check the closed object separately.
FTBQuestsKubeJSEvents.closeQuest(event => {
	console.info('Closed quest ' + (event.closedObject === event.quest))
})
```

## What it does

Opening a quest in the quest viewer logs `Opened quest true`. Closing the same quest logs `Closed quest true`. Each message appeared once for a temporary quest. The comparisons show that the object on each event is the quest you opened or closed.
