---
title: "Parse a case-insensitive pattern"
topic_id: core.server.regex-parse
kind: guide
folders:
  - server_scripts
examples:
  - core.server.regex-parse.example1
---

Look for `CORE1201 regex-parse` in the log.

Save this in `kubejs/server_scripts/regex-parse.js`. Start the server.

```javascript
// Parse a case-insensitive pattern.
ServerEvents.loaded(event => {
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const pattern = Helpers.parseRegex('/stone/i')
	console.info(
		'CORE1201 regex-parse regex ' +
			[pattern.matcher('STONE').matches(), Helpers.toRegexString(pattern)].join('/') +
			' END'
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.parseRegex('/stone/i')` matched `STONE`. `Helpers.toRegexString(pattern)` preserved the delimiters and flag. The global `Utils` object lacks `parseRegex()`.
