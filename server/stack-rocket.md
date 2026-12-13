---
layout: wiki
title: "Set firework flight duration"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const rocket = Item.fireworks({ flight_duration: 2, explosions: [] })
  console.info('stack-rocket ' + (rocket.flightDuration()))
})
```

## What it does

Builds a fireworks component with flight duration 2 and no explosions. The log reads the duration back from the component.
