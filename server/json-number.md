---
layout: wiki
title: "Read a JSON number"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const number = JsonIO.parseRaw('42')
  console.info('json-number ' + ([JsonIO.toPrimitive(number), JsonIO.toArray(number).size()].join(' / ')))
})
```

## What it does

Reads the primitive number 42. Converting it to an array yielded one element.
