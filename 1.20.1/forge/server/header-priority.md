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

Use separate files with the names shown. The first file initializes `global.files`. Run this example on its own because the other header examples reuse that list and some filenames.

## Syntax

`// priority: 100`

Higher priorities run first. The example also uses `// priority=30`. If a file has two priority directives, the later one sets the priority.

## Examples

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

The priority 100 file creates the list. The priority 30 file adds `present`, then the priority −2 file adds `late`. The final list is `["present", "late"]`. A default-priority file would run between those last two files.
