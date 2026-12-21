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

Use separate files with the names shown. The first file initializes `global.files`. Run this example on its own because the other header examples reuse that list and some filenames.

## Syntax

`// requires: minecraft` and `// requires: kubejs`

Put each required mod ID on its own line. All listed mods must be present for the script to run.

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

`kubejs/server_scripts/missing.js`

```javascript
// requires: absentmod
// requires: minecraft
global.files.push('missing')
```

## What it does

The installed Minecraft and KubeJS mods satisfy both requirements in `require_both.js`. It adds `present`. With `absentmod` missing, `missing.js` never adds `missing`, even though Minecraft is installed.
