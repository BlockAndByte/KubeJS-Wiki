---
title: "Stop a named scripted spell"
topic_id: addon.kubethaum.scripted-spell
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.scripted-spell.example1
---

Use a key to select one scripted spell.

Save this in `kubejs/server_scripts/scripted-spell.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.scriptedSpell(key, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'freeze'` | Only handle the matching spell key. |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
// Listen only for the named scripted spell.
ThaumaturgeEvents.scriptedSpell('freeze', event => {
  console.info(event.getKey() + ' power ' + event.getPower())
  event.stop()
})
```

## What it does

The `freeze` callback logged power 7 and stopped the matching event. A second event with the key `other` continued.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
