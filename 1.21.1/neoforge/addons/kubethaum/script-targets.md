---
title: "Read the targets of a scripted spell"
topic_id: addon.kubethaum.script-targets
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.script-targets.example1
---

Install the [Victus spell part](victus-part.md) and reopen the world. Use an Instant Self focus ending with that part. Check the server log for the number of targets.

Save this in `kubejs/server_scripts/script-targets.js`. Open a test world to load it. Use a wand without vis for the first attempt and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.scriptedSpell(key, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'count_victus'` | Only handle the matching spell key. |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
// Match the key in the scripted effect definition.
ThaumaturgeEvents.scriptedSpell('count_victus', event => {
  let targets = event.getTargets()
  console.info('Victus targets ' + targets.size())
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. A funded cast reached the callback with one target. The same wand without vis did not trigger it.
