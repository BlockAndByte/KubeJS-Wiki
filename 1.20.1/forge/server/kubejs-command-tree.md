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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/kubejs-command-tree.js`

```javascript
// Find the KubeJS commands.
ServerEvents.loaded(event => {
	const s = event.server
	const root = s.getCommands().dispatcher.root
	const main = root.getChild('kubejs')
	function children(node) {
		const list = []
		node.children.forEach(n => list.push(n.name))
		return list.sort().join(',')
	}
	console.info(
		'CORE1201 root ' +
			[root.getChild('kjs').redirect === main, children(main)].join('/') +
			' END'
	)
	console.info(
		'CORE1201 branches ' +
			[
				children(main.getChild('reload')),
				children(main.getChild('errors')),
				children(main.getChild('stages')),
				children(main.getChild('persistent_data')),
				children(main.getChild('export'))
			].join('/') +
			' END'
	)
})
```

## What it does

`/kjs` and `/kubejs` share the same command tree. The integrated server registered `custom_command`, `dump_internals`, `dump_registry`, `errors`, `export`, `generate_typings`, `hand`, `help`, `hotbar`, `inventory`, `list_tag`, `offhand`, `packmode`, `painter`, `persistent_data`, `reload` and `stages`. This inventory describes registration. Available options depend on permission and context.

The `reload` branch contained `client_scripts`, `config`, `lang`, `server_scripts`, `startup_scripts` and `textures`. The `errors` branch listed `client`, `server` and `startup`.

The command tree lacked `input_recipes`, `output_recipes` and `check_recipe_conflicts`.
