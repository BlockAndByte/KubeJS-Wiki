---
title: "Skip a script file"
topic_id: core.server.header-ignore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.header-ignore.example1
  - core.server.header-ignore.example2
  - core.server.header-ignore.example3
---

Use separate files with the names shown. The first file initializes the shared list.

`kubejs/server_scripts/z_init.js`

```javascript
// priority: 100
global.files=[]
```

`kubejs/server_scripts/ignore.js`

```javascript
// ignore: true
global.files.push('ignore')
```

`kubejs/server_scripts/ignored.js`

```javascript
global.files.push('ignored')
// ignored: true
```

## What it does

Both `// ignore: true` and `// ignored: true` prevented the script from running. One of those comments appeared below executable code and still skipped the whole file. Put it at the top so readers see it.
