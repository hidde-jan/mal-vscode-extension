Available on [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=mal-lang.mal-vscode-extension).

# MAL VSCode plugin

Uses the mal-language-server to give language support to .mal-files in VSCode.

Uses a language-configuration and language syntax file to get syntax highlighting.

## Installation

1. Install the [mal-language-server](https://pypi.org/project/mal-language-server/) globally (`pip install mal-language-server`)
2. Install the [mal-vscode-extension](https://marketplace.visualstudio.com/items?itemName=mal-lang.mal-vscode-extension) extension in VSCode
3. Open a .mal-file

## Formatting

Run **Format Document** (`Shift+Alt+F`) to format a .mal-file using the language server's formatter. To format on save, add this to your settings:

```json
"[mal]": { "editor.formatOnSave": true }
```

Formatter and linter options go in a `.mal.toml` file in your project (see the [mal-language-server](https://github.com/mal-lang/mal-ls) docs), for example `align-associations = true` under `[format]`.

MAL files default to two-space indentation. Files with syntax errors are left untouched.

## Important mentions

- [mal-language-server](https://github.com/mal-lang/mal-ls) created by Tobiky and tagyieh.
- Syntax higlight and language configuration in this repository created by Sandor Berglund
- Language Server client written by Joakim Loxdal
