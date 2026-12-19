---
title: "Require installed mods"
topic_id: core.server.header-requires
kind: guide
folders:
  - server_scripts
examples:
  - core.server.header-requires.example1
  - core.server.header-requires.example2
  - core.server.header-requires.example3
---

Use separate files with the names shown. The first file initializes the shared list.

`kubejs/server_scripts/z_init.js`

```javascript
// priority: 100
global.files=[]
```

`kubejs/server_scripts/require_both.js`

```javascript
// priority=30
// requires: minecraft
// requires: kubejs
global.files.push('present')
```

`kubejs/server_scripts/missing.js`

```javascript
// requires: absentmod
// requires: minecraft
global.files.push('missing')
```

## What it does

Give each required mod its own line, such as `// requires: minecraft` followed by `// requires: kubejs`. The script ran with both present. Another file that also required a missing mod was skipped.
