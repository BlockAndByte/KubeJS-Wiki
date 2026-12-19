---
title: "Load a script for a pack mode"
topic_id: core.server.header-pack-mode
kind: guide
folders:
  - server_scripts
examples:
  - core.server.header-pack-mode.example1
  - core.server.header-pack-mode.example2
---

Use separate files with the names shown. The first file initializes the shared list.

`kubejs/server_scripts/z_init.js`

```javascript
// priority: 100
global.files=[]
```

`kubejs/server_scripts/mode.js`

```javascript
// packmode: orchard
// priority: -5
// priority: 10
global.files.push('orchard')
```

## What it does

A file with `// packmode: orchard` initially stayed inactive. After `/kjs packmode orchard` and `/kjs reload server_scripts`, it ran between the higher-priority file and the default-priority file.
