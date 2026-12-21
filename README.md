# Block & Byte KubeJS Wiki

Find verified KubeJS examples for your Minecraft version and mod loader. Each guide focuses on one task, such as changing a recipe, responding to a player event or using an addon.

**[Open the wiki](https://blockandbyte.github.io/KubeJS-Wiki/)** · [All pages](https://blockandbyte.github.io/KubeJS-Wiki/all-pages.txt) · [Report an issue](https://github.com/BlockAndByte/KubeJS-Wiki/issues/new)

## Choose your edition

| Minecraft | Loader | KubeJS | Example | Addons |
| --- | --- | --- | --- | --- |
| [26.1.2](https://blockandbyte.github.io/KubeJS-Wiki/26.1.2/neoforge/) | NeoForge 26.1.2.130 | 8.0.8 and 8.0.9 | [Add a shaped recipe](https://blockandbyte.github.io/KubeJS-Wiki/26.1.2/neoforge/server/recipes/add-recipes/add-shaped-recipe.html) | [NeoForge addons](https://blockandbyte.github.io/KubeJS-Wiki/26.1.2/neoforge/addons/) |
| [1.21.1](https://blockandbyte.github.io/KubeJS-Wiki/1.21.1/neoforge/) | NeoForge 21.1.268 | 2101.7.2-build.381 | [Add a shaped recipe](https://blockandbyte.github.io/KubeJS-Wiki/1.21.1/neoforge/server/add-shaped.html) | [Built-in recipe viewer integrations](https://blockandbyte.github.io/KubeJS-Wiki/1.21.1/neoforge/client/recipe-viewer-events.html) |
| [1.20.1](https://blockandbyte.github.io/KubeJS-Wiki/1.20.1/forge/) | Forge 47.4.28 | 2001.6.5-build.26 | [Add a shaped recipe](https://blockandbyte.github.io/KubeJS-Wiki/1.20.1/forge/server/add-shaped.html) | [Forge addons](https://blockandbyte.github.io/KubeJS-Wiki/1.20.1/forge/addons/) |

Use the version picker to switch editions. If the same topic is available, the picker takes you there. Otherwise, it offers the other edition’s home page.

## Use an example

1. Check the builds and required mods listed on the article. A script verified on one build can behave differently on another.
2. Copy the example into the indicated script folder. Follow the page’s instructions to load the script and trigger the event.
3. Compare the result with **What it does**. Check **Issues** for any reproduced limitations.

For example, the Forge edition separates [built-in integrations with Game Stages, JEI and REI](https://blockandbyte.github.io/KubeJS-Wiki/1.20.1/forge/tasks/use-mod-integrations.html) from [addons that extend KubeJS](https://blockandbyte.github.io/KubeJS-Wiki/1.20.1/forge/addons/).

## Report a problem

Include the article URL, Minecraft version, loader, KubeJS build and relevant addon versions. Describe what you did, what you expected and what happened. If an error appeared, include only the relevant lines and remove private paths, tokens and server addresses.

## Contribute

GitHub Pages builds the site from Markdown with Jekyll and Kramdown’s GitHub Flavored Markdown input. You can edit articles directly on GitHub. The public repository contains the site and its validation checks. Maintainers keep the test evidence and generation tools separately.

### Add an article

1. Start in [`26.1.2/neoforge/`](26.1.2/neoforge/), [`1.21.1/neoforge/`](1.21.1/neoforge/), or [`1.20.1/forge/`](1.20.1/forge/). Use a nearby guide as a template. Reuse the same `topic_id` for the same task across editions. Choose a new ID for a new task.
2. Describe the verified behavior, show a complete fenced example with the language specified and explain what it does. Include prerequisites and the action that triggers the script. Add **Issues** only for a limitation you reproduced.
3. Link the guide in the edition’s `_navigation.md` or the addon’s menu under `addons/_menus/`. Submit the Markdown with a short summary of how you verified it. Maintainers regenerate the menus, topic map, records and search data before publication.

### Edit an existing guide

For example, to clarify when a player receives a hoe, edit `26.1.2/neoforge/server/players/inventories/player-give-hand.md`. State the empty-hand requirement before the example and keep the separate failure case under **Issues**. Keep the filename, `topic_id: core.server.player-give-hand` and example ID unchanged so bookmarks, version links and evidence still refer to the same guide.

If the label changes, edit the matching link in `26.1.2/neoforge/_navigation.md`. Addon menus live in `addons/_menus/` inside the version directory. Put argument explanations immediately above calls in argument order. Include units and explain flags when they affect the result.

## Code formatting

Use actual tabs for indentation inside JavaScript code blocks. The website displays a tab at four spaces. Keep recipe spaces inside quoted pattern rows exactly as written.

- Prefer `const`. Use `let` for reassigned variables. Preserve version-specific syntax when changing it would alter behavior.
- Use descriptive `camelCase` variable names. Use `SCREAMING_SNAKE_CASE` for named constants, while ordinary immutable local variables remain `camelCase`.
- Name event callback parameters `event`. Prefer arrow functions and omit parentheses around one simple parameter. Preserve functions that depend on their own `this`, `arguments`, constructor behavior or generator semantics.
- Use the `minecraft:` namespace for vanilla item IDs. Use single quotes unless double quotes avoid unnecessary escaping.
- Omit trailing commas and unnecessary semicolons. Keep a semicolon when JavaScript requires it to separate statements.
- Put a space after `//` and capitalize prose comments. Preserve machine-readable script headers verbatim.
- Write integral values as `5`, with no unnecessary `.0`.
- Put a space after `if`, `for` and similar keywords. Use braces for branches except simple early returns.
- Prefer bean properties only when equivalence with the method call has been verified on the selected KubeJS version. Keep explicit methods in API comparisons and examples that teach those methods.
- Expand shaped recipes with each argument on a separate line. Put each pattern row and mapping entry on its own line. Short, readable shapeless calls can stay on one line. Indent nested entries once more and align closing brackets with their opening structure. Keep chained modifiers after the closing parenthesis.

### Explanatory comments

Apply these rules to every example, including startup, server, client, addon and verification pages.

- Put a short explanation immediately above each `const` declaration and each event registration or `event` call. Apply the same convention to `let` declarations. An existing accurate comment can satisfy the rule.
- Explain the purpose of the next operation. For example, say “Remove the existing pickaxe recipe before reusing its ID.” Avoid comments that merely say “Call remove.”
- For declarations, explain what value is being stored and why the following code needs it. Distinguish creating an entity from spawning one and opening a transaction from committing it.
- Keep comments brief, use sentence case, and match the indentation of the code they describe. Use a space after `//` and finish explanatory sentences with a period.
- Keep script headers such as `//requires:` unchanged. They are instructions to KubeJS rather than prose comments.
- Use the comment syntax of the example's language. PowerShell uses `#`. Java uses `//`. Describe raw HTTP requests in surrounding prose so the request remains copyable.
- Comments must describe verified behavior. Do not introduce an unsupported guarantee about saving, synchronization, timing or client appearance.

### Code block layout

- Use a fenced code block with the correct language label. Keep complete examples usable when copied.
- Use tabs for nesting and display them at four spaces. Preserve meaningful whitespace inside strings, especially shaped recipe rows.
- Expand shaped recipes with the output, pattern and mapping object on separate lines. Give pattern rows and mapping entries their own lines and indent each nested level once more.
- Keep short shapeless calls on one line when the output, ingredients and modifiers are easy to read. Expand longer calls or ingredient lists when that improves readability.
- Put a short inline comment beside each shaped recipe row to show its crafting grid positions from left to right. Label empty slots as `Empty`. Use the ingredient name when known and keep the symbol mapping directly below the pattern. A tag's representative item must not imply that it is the only accepted item.
- Align closing brackets with their opening structure. Keep modifiers attached to the recipe call after its closing parenthesis.
- Keep explanatory comments directly above their operations. Use blank lines between distinct tasks, such as the pickaxe and chestplate examples.
- Keep the rendered recipe illustration below its example script. The row comments inside the script and the illustration must agree.
- Preserve existing correct comments. Check the parsed code before and after adding comments so an annotation cannot accidentally disable or change a statement.

The `.editorconfig` and `.prettierrc.json` files provide editor defaults. Recipe expansion and explanatory comments are additional editorial rules. Formatting must preserve string contents, regular expressions, template literals and the meaning of tested examples. Changes to Java bindings or script behavior need focused runtime verification before publication.

The formatting conventions draw on the [KubeJS contribution guide](https://kubejs.com/wiki/contributing#formatting-rules) and the [expanded recipe examples](https://kubejs.com/wiki/tutorials/recipes#shaped).

## Site structure

- The root [`index.md`](index.md) lists editions from [`_data/releases.yml`](_data/releases.yml). Each edition’s own `index.md` links to its task guides.
- Keep script-specific instructions in the article. Jekyll uses the edition defaults and generated data to render navigation, run instructions and related guides.
- Use Markdown tables and fenced code in articles. Keep common markup in `_includes/` and presentation in `styles.css`. The shared layout is `_layouts/wiki.html`.
- `_includes/modifiers.md` contains the shared Markdown reference. The include type selects the applicable methods.
- To display a recipe, put `{% include recipes.html ids="diamond_pickaxe diamond_chestplate" %}` below the preview heading with a blank line in between. Use IDs from `_data/recipes.json`. Jekyll builds each grid and its accessible item labels through the shared recipe and slot includes. The published JSON URL still serves the same data.
- Use a Markdown blockquote below an Issues heading to highlight a verified limitation.

## Credits and licensing

See the [26.1.2 NeoForge credits](26.1.2/neoforge/credits.md), [1.21.1 NeoForge credits](1.21.1/neoforge/credits.md), and [Forge credits](1.20.1/forge/credits.md) for Minecraft imagery, addon projects and documentation sources. The syntax highlighter is distributed under its [MIT license](assets/prism/LICENSE.txt).

## Publishing and version checks

- Keep unverified ideas and roadmap drafts outside the published tree. A reference table links to the individual verified guides. Keep their topic IDs and examples intact.
- Follow the edition’s existing folder structure for core articles. Put addon guides under `addons/<addon-id>/`. When moving an article, update its incoming links and keep its topic ID. Do not generate redirects for old paths.
- Add a release to `_data/releases.yml` and its folder defaults in `_config.yml` only after its inventory and evidence are ready. Select the current release for each loader in `_data/latest.json`. The version picker uses the topic ID and offers the release home if that topic is unavailable.
- Jekyll generates `all-pages.txt` and `sitemap.xml` from the topic map. Both list canonical content only. Only the latest-version shortcuts use HTML redirects. They preserve query strings and fragments when JavaScript runs.
- The validation workflow builds without deploying. For a local Jekyll build, run `python _checks/site.py _site` and `node _checks/search.cjs` from the repository root. Rebuild the generated metadata with the project tools after editing content. Review version gaps and similar titles before publishing.
