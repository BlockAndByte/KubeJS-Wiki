---
title: "Check block atlas support"
topic_id: core.client.atlas-sprite-registry
kind: guide
folders:
  - client_scripts
examples:
  - core.client.atlas-sprite-registry.example1
---

**Unavailable on this build.** This diagnostic registers a listener, but Forge did not dispatch the callback. The counter stayed at zero.

Load this client script before joining the test world.

`kubejs/client_scripts/atlas-sprite-registry.js`

**Compatibility check only.** The Forge build tested here did not dispatch this event.

## Syntax

`ClientEvents.atlasSpriteRegistry(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:textures/atlas/blocks.png'` | Atlas whose sprites are being registered. |
| `callback` | `event => { … }` | Runs when `ClientEvents.atlasSpriteRegistry` fires. |

## Example

```javascript
// Check block atlas support.
let atlas = 0
// Pass the event filter and callback.
ClientEvents.atlasSpriteRegistry('minecraft:textures/atlas/blocks.png', event => atlas++)
```

## What it does

The Forge client created the block atlas during resource loading. When called on a manually constructed event, register forwarded minecraft:item/diamond_hoe to its supplied consumer. Automatic client delivery is a separate check.

## Issues

> The listener for `minecraft:textures/atlas/blocks.png` received zero callbacks. The [Forge handler in this release](https://github.com/kube-mods/kubejs/blob/ba142541dcc1d230383f4a55e38dd92ff10d1029/forge/src/main/java/dev/latvian/mods/kubejs/forge/KubeJSForgeClient.java#L79-L82) has the dispatch code commented out. Do not depend on this event for sprite registration on this build.
