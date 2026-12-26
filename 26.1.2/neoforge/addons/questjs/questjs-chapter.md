---
title: Track a chapter opening and closing
check_scope: Direct event dispatch
topic_id: addon.questjs.questjs-chapter
kind: guide
addon_id: questjs
folders:
  - client_scripts
examples:
  - addon.questjs.questjs-chapter.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Log which chapter event fired and check the object it carries.

## Syntax

`FTBQuestsKubeJSEvents.openChapter(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `FTBQuestsKubeJSEvents.openChapter` fires. |

`FTBQuestsKubeJSEvents.closeChapter(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `FTBQuestsKubeJSEvents.closeChapter` fires. |

Register `FTBQuestsKubeJSEvents.openChapter` and `FTBQuestsKubeJSEvents.closeChapter` on the client. Compare `event.openedObject` or `event.closedObject` with `event.chapter` in the corresponding callback.

## Example

```javascript
// Compare the opened object with the chapter in this event.
FTBQuestsKubeJSEvents.openChapter(event => {
	console.info('Opened chapter ' + (event.openedObject === event.chapter))
})

// Check the closed object separately.
FTBQuestsKubeJSEvents.closeChapter(event => {
	console.info('Closed chapter ' + (event.closedObject === event.chapter))
})
```

## What it does

Both comparisons return `true` when the event carries the same chapter you opened or closed. Posting one event of each kind directly on the client left the saved quest book unchanged.
