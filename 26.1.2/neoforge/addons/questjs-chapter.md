---
title: Track a chapter opening and closing
topic_id: addon.questjs.questjs-chapter
kind: guide
addon_id: questjs
folders:
  - client_scripts
examples:
  - addon.questjs.questjs-chapter.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../client/index.md)

Log which chapter event fired and check the object it carries.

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

The addon delivered one open event and one close event for a test chapter. Both comparisons returned true. The test posted events directly on the client without changing a saved quest book.
