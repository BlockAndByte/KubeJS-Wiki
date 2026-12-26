---
title: "Detect an opened quest chapter"
topic_id: addon.questjs.chapter
kind: guide
addon_id: questjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.questjs.chapter.example1
---

Requires [FTB Quests KubeJS Events 2.1.2](https://www.curseforge.com/minecraft/mc-mods/questjs/files/9621896).

`kubejs/client_scripts/questjs_chapter.js`

## Syntax

`FTBQuestsKubeJSEvents.openChapter(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `FTBQuestsKubeJSEvents.openChapter` fires. |

## Example

```javascript
// Report when a player opens a quest chapter.
FTBQuestsKubeJSEvents.openChapter(event => {
	console.info('Quest chapter opened')
})
```

## What it does

Opening a chapter through the FTB Quests screen writes a message to the client log.
