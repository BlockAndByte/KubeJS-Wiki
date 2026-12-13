---
layout: wiki
title: "Run code on a tick interval"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Count calls to `ServerEvents.tick` and use the remainder operator to select every twentieth tick.

```javascript
let elapsedTicks = 0
ServerEvents.tick(event => {
    elapsedTicks++
    if (elapsedTicks % 20 === 0) {
        event.getServer().getPersistentData().putInt('example_elapsed_ticks', elapsedTicks)
    }
})
```

## What it does

Writes the elapsed tick count to server persistent data at multiples of 20. The counter starts when the script loads.

[Community example that inspired this script](https://github.com/liopyu/ussr/blob/main/kubejs/server_scripts/servertick.js)
