---
title: Track a chapter group opening and closing
check_scope: Direct event dispatch
topic_id: addon.questjs.questjs-chaptergroup
kind: guide
addon_id: questjs
folders:
  - client_scripts
examples:
  - addon.questjs.questjs-chaptergroup.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Log which chapter group event fired and check the object it carries.

## Syntax

`FTBQuestsKubeJSEvents.openChapterGroup(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `FTBQuestsKubeJSEvents.openChapterGroup` fires. |

`FTBQuestsKubeJSEvents.closeChapterGroup(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `FTBQuestsKubeJSEvents.closeChapterGroup` fires. |

Register `FTBQuestsKubeJSEvents.openChapterGroup` and `FTBQuestsKubeJSEvents.closeChapterGroup` on the client. Compare `event.openedObject` or `event.closedObject` with `event.chapterGroup` in the corresponding callback.

## Example

```javascript
// Compare the opened object with the chapter group in this event.
FTBQuestsKubeJSEvents.openChapterGroup(event => {
	console.info('Opened chapter group ' + (event.openedObject === event.chapterGroup))
})

// Check the closed object separately.
FTBQuestsKubeJSEvents.closeChapterGroup(event => {
	console.info('Closed chapter group ' + (event.closedObject === event.chapterGroup))
})
```

## What it does

Both comparisons return `true` when the event carries the same chapter group you opened or closed. Posting one event of each kind directly on the client left the saved quest book unchanged.

The [chapter](questjs-chapter.md) and [quest](questjs-quest.md) checks also identified the opened or closed object when events were posted directly.
