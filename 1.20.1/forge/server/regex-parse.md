---
title: "Parse a case-insensitive pattern"
topic_id: core.server.regex-parse
kind: guide
folders:
  - server_scripts
examples:
  - core.server.regex-parse.example1
---

Look for `regex-parse` in the log.

Save this in `kubejs/server_scripts/regex-parse.js`. Start the server.

## Syntax

`Helpers.parseRegex(text)` reads a slash-delimited pattern. The `i` flag requests case-insensitive matching.

## Example

```javascript
// Parse a case-insensitive pattern.
ServerEvents.loaded(event => {
	// Load the regex parser.
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Build a case-insensitive pattern.
	const pattern = Helpers.parseRegex('/stone/i')
	console.info(
		'regex-parse regex ' +
			[pattern.matcher('STONE').matches(), Helpers.toRegexString(pattern)].join('/')
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.parseRegex('/stone/i')` matched `STONE`. `Helpers.toRegexString(pattern)` preserved the delimiters and flag. The global `Utils` object lacks `parseRegex()`.
