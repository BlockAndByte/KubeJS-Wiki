---
layout: wiki
title: "Read a time-limited value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  let calls = 0
  const value = Utils.expiringLazy(() => ++calls, Java.loadClass('java.time.Duration').ofSeconds(5))
  console.info('util-expire ' + (value.get() + ' ' + value.get() + ' ' + calls))
})
```

## What it does

The two immediate reads reused the first value. This example does not check the value after the five-second lifetime.
