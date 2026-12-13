---
layout: wiki
title: "Inspect styled text and siblings"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const line = Text.of('A').blue().append(Text.of('B'))
  console.info('text-structure ' + (line.hasStyle() + ' / ' + line.hasSiblings() + ' / ' + line.isEmpty()))
})
```

## What it does

The component has a blue style, has a sibling after `append`, and is nonempty.
