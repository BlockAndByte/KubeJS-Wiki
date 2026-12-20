---
title: "Choose a script filename and folder depth"
topic_id: core.server.script-file-selection
kind: guide
folders:
  - server_scripts
examples:
  - core.server.script-file-selection.example1
  - core.server.script-file-selection.example2
  - core.server.script-file-selection.example3
  - core.server.script-file-selection.example4
  - core.server.script-file-selection.example5
---

Use separate files with the names shown. The first file initializes the shared list.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/probe.js`

```javascript
// priority: 100
global.extensions=[]
ServerEvents.loaded(event=>{
	console.info('CORE1201 scripts '+global.extensions.sort().join(',')+' END')
})
```

`kubejs/server_scripts/sub/fruit.js`

```javascript
global.extensions.push('nested')
```

`kubejs/server_scripts/new.ts`

```javascript
global.extensions.push('ts')
```

`kubejs/server_scripts/a/b/c/d/e/f/g/h/i/ten.js`

```javascript
global.extensions.push('depth10')
```

`kubejs/server_scripts/a/b/c/d/e/f/g/h/i/j/eleven.js`

```javascript
global.extensions.push('depth11')
```

## What it does

The server loaded a nested `.js` file and JavaScript saved in a `.ts` file. This only tested JavaScript syntax. It skipped `.d.ts`, `.js.disabled` and `.JS`. Counting from `server_scripts`, a file inside nine nested folders loaded. A file inside ten nested folders was skipped. The server class filter blocked direct Java class lookup for script files, packs and platform metadata.
