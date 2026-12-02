# rtl-dialog

A Claude Code mod that makes the question dialog (the one Claude opens to ask you to pick an option) readable in Arabic.

The dialog lays every line out left-to-right. An Arabic sentence that contains English words (technical terms, field names) then shows its words in the wrong order. This mod wraps every line that contains Arabic in an invisible right-to-left isolate (Unicode `RLI` … `PDI`), so the line reads right-to-left and the English words stay where they belong. Lines without Arabic (code, English) are left untouched.

It changes only what the dialog draws: the question Claude asked and the answer it gets back are unchanged. It works on every surface (VS Code, the desktop app, the terminal).

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install rtl-dialog --marketplace amrmustafa02/claude-rtl-dialog
```

From a shell:

```
claude plugin install rtl-dialog --marketplace amrmustafa02/claude-rtl-dialog
```

Answer `y` to add the marketplace, then pick the user scope. The mod is active in every session started after that, including the VS Code extension.

## Limits

- The line order is fixed; a line may still be aligned to the left.
- A question's short header chip is capped at 12 characters, so a long Arabic header is left as it is.
- Only the question dialog is changed, not chat messages.

## License

MIT
