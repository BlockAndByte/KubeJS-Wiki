---
title: Check the physical client
topic_id: addon.renderjs.renderjs-client
kind: guide
addon_id: renderjs
folders:
  - server_scripts
examples:
  - addon.renderjs.renderjs-client.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check which physical side is running the game.

## Syntax

`console.info(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `'Client installation ' + RenderJSUtil.client` | Message written to the log. |

## Example

```javascript
// Check whether the game runs in a client installation.
console.info('Client installation ' + RenderJSUtil.client)
```

## What it does

A single-player world logs true even from a server script. This check identifies the physical side. It cannot tell you which script folder is running.

## Render callbacks

Screen and living entity callbacks ran before and after rendering. These checks establish callback delivery. They do not establish the appearance of a custom model.
