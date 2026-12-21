---
title: Filter diagnostic lines before logging
topic_id: core.server.filter-diagnostic-lines
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-diagnostic-lines.example
section: Server scripts
related:
  - core.server.util-console-debug-output
  - core.server.util-console-muted
  - core.client.log-message
  - core.server.util-console-line
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the stack trace collector.
	const Collector = Java.loadClass('dev.latvian.mods.kubejs.util.StackTraceCollector')
	// Load the pattern compiler.
	const Pattern = Java.loadClass('java.util.regex.Pattern')
	// Keep collected lines in order.
	const lines = new (Java.loadClass('java.util.ArrayList'))()
	// Discard one label and uppercase the remaining lines.
	// Lines, pattern, filter.
	const writer = new Collector(lines,Pattern.compile('end_marker'),s => s === 'skip' ? '' : s.toUpperCase())
	writer['print(java.lang.String)']('  first  \n\nskip\nsecond\n')
	console.info('RESULT tracefilter.print ' + Array.from(lines).join('/'))
	writer['println(java.lang.Object)'](42)
	writer['println(java.lang.String)']('  last  ')
	console.info('RESULT tracefilter.overloads ' + Array.from(lines).join('/'))
	writer['print(java.lang.String)']('before\nend_marker here\nafter')
	writer['println(java.lang.String)']('ignored')
	console.info('RESULT tracefilter.stop ' + Array.from(lines).join('/'))
})
```

## What it does

The collector skips blank lines, trims whitespace and stops before the marker. It ignores later lines. The object overload prints 42 as 42.0. The explicit string overload keeps multiline text from being treated as a single character.
