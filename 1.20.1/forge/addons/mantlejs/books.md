---
title: "Listen for book registration"
topic_id: addon.mantlejs.books
kind: guide
addon_id: mantlejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.mantlejs.books.example1
---

Requires [MantleJS 0.1-alpha.3](https://modrinth.com/mod/mantlejs/version/IxdcqMaC).

`kubejs/startup_scripts/mantlejs_books.js`

## Syntax

`MantleJSEvents.bookRegistry(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `MantleJSEvents.bookRegistry` fires. |

## Example

```javascript
// Log when Mantle collects book definitions.
MantleJSEvents.bookRegistry(event => {
	console.info('Mantle is collecting books')
})
```

## What it does

The callback wrote the message twice during integrated startup. Avoid assuming a single invocation.
