---
title: "Find the KubeJS commands"
topic_id: core.server.kubejs-command-tree
kind: guide
folders:
  - server_scripts
examples:
  - core.server.kubejs-command-tree.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/kubejs-command-tree.js`

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`s.getCommands()`

Runs when the server finishes loading.

## Example

```javascript
// Find the KubeJS commands.
ServerEvents.loaded(event => {
	// Get the server.
	const s = event.server
	// Read the command root.
	const root = s.getCommands().dispatcher.root
	// Locate the KubeJS command.
	const main = root.getChild('kubejs')
	function children(node) {
		// Collect subcommand names.
		const list = []
		node.children.forEach(n => list.push(n.name))
		return list.sort().join(',')
	}
	console.info(
		'root ' +
			[root.getChild('kjs').redirect === main, children(main)].join('/')
	)
	console.info(
		'branches ' +
			[
				children(main.getChild('reload')),
				children(main.getChild('errors')),
				children(main.getChild('stages')),
				children(main.getChild('persistent_data')),
				children(main.getChild('export'))
			].join('/')
	)
})
```

## What it does

`/kjs` and `/kubejs` share the same command tree. The integrated server registered `custom_command`, `dump_internals`, `dump_registry`, `errors`, `export`, `generate_typings`, `hand`, `help`, `hotbar`, `inventory`, `list_tag`, `offhand`, `packmode`, `painter`, `persistent_data`, `reload` and `stages`. This inventory describes registration. Available options depend on permission and context.

The `reload` branch contained `client_scripts`, `config`, `lang`, `server_scripts`, `startup_scripts` and `textures`. The `errors` branch listed `client`, `server` and `startup`.

The command tree lacked `input_recipes`, `output_recipes` and `check_recipe_conflicts`.

## Related tasks

- [Inspect a held stack](../get-started/inspect-held-item.md)
