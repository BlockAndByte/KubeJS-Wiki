---
layout: wiki
title: "Compare JSON hashes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const raw = '{"item":"minecraft:diamond_hoe","count":1}'
  const value = JsonIO.parseRaw(raw)
  console.info('json-hash ' + ([JsonIO.getJsonHashBytes(value).length, JsonIO.getJsonHashString(value) === JsonIO.getJsonHashString(JsonIO.parseRaw(raw)), JsonIO.getJsonHashString(value) === JsonIO.getJsonHashString(JsonIO.parseRaw('42'))].join(' / ')))
})
```

## What it does

Two parses of the same input returned equal hash strings. Replacing the object with a number changed the result. `getJsonHashBytes` returned 41 bytes for this input.
