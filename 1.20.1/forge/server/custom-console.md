---
title: "Write to a named console"
topic_id: core.server.custom-console
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-console.example1
---

Save this in `kubejs/server_scripts/custom-console.js`. Start the server.

```javascript
// Write a message during server startup.
ServerEvents.loaded(event => {
	// Choose the logger name.
	const log=Java.createConsole('AuditCore')
	// Pass the format string and the two words to insert into its placeholders.
	log.infof('Fixture %s %s','wrappers','ok')
})
```

## What it does

The server log showed Fixture wrappers ok under the AuditCore logger. The two placeholders take the following arguments in order.
