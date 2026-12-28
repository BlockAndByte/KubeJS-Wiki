---
title: "Log the number of clay balls crafted"
topic_id: addon.kubethaum.crucible-output
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-output.example1
---

Use the [clay recipe](crucible-coal.md) and check the server log for the output count.

Save this in `kubejs/server_scripts/crucible-output.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.crucibleCrafted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.crucibleCrafted(event => {
  let result = event.getResult()
  if (result.id === 'minecraft:clay_ball') console.info('Crafted clay ' + result.count)
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. The callback reported two clay balls. The test also checked the dropped output stack.
