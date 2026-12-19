---
title: "Set script loading priority"
topic_id: core.server.header-priority
kind: guide
folders:
  - server_scripts
examples:
  - core.server.header-priority.example1
  - core.server.header-priority.example2
  - core.server.header-priority.example3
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

`kubejs/server_scripts/a_last.js`

```javascript
// priority: -2
global.files.push('late')
```

## What it does

A file using `// priority: 100` initialized a shared list before a file using `// priority=30`. Default priority ran next, followed by `// priority: -2`. With two priority headers, the later value won.
