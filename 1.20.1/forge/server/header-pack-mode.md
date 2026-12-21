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

Use separate files with the names shown. The first file initializes `global.files`. Run this example on its own because the other header examples reuse that list and some filenames.

## Syntax

`// packmode: orchard`

Replace `orchard` with the pack mode that should load this file. In the example, the script stays inactive until the selected mode matches.

## Examples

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

The second file adds `orchard` only in that mode. Switch with `/kjs packmode orchard` and reload with `/kjs reload server_scripts`. The second priority directive sets the priority to 10, so the file runs after `z_init.js`.
