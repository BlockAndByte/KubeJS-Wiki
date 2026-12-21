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

Use separate files with the names shown. The first file initializes `global.files`. Run this example on its own because the other header examples reuse that list and some filenames.

## Syntax

`// ignore: true` or `// ignored: true`

Either directive skips the entire file. Put it at the top so it is easy to spot.

## Examples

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

Neither `ignore.js` nor `ignored.js` adds a value to `global.files`. In the last file, even the line above the directive is skipped.
