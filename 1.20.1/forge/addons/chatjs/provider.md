---
title: "Read the AI provider name"
topic_id: addon.chatjs.provider
kind: guide
addon_id: chatjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.chatjs.provider.example1
---

Requires [ChatJS 1.0.2](https://modrinth.com/mod/chatjs/version/Ho6RPEzN).

`kubejs/server_scripts/chatjs_provider.js`

Use server scripts in single-player for this check. The dedicated server failed during initialization.

## Syntax

`openai.currentProvider()` returns the configured provider name without querying it.

## Example

```javascript
// Read the current provider name without sending a prompt.
ServerEvents.loaded(event => {
	console.info(openai.currentProvider())
})
```

## What it does

This server script logged OpenAI in single-player without sending a request.

## Issues

> The dedicated server could not initialize ChatJS because the class org.apache.http.client.HttpResponseException was missing. Client scripts did not expose openai.
