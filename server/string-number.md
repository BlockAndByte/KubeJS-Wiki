---
layout: wiki
title: "Parse numbers with a fallback"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('string-number ' + (StringUtils.parseInt('42', -1) + ' ' + StringUtils.parseLong('5000', -1) + ' ' + StringUtils.parseFloat('1.25', -1) + ' ' + StringUtils.parseDouble('oops', -1)))
})
```

## What it does

Parses the first three strings as numbers. The invalid double returns the supplied fallback of −1.
