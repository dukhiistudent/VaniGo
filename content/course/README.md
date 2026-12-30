# Course files

One file per section of the story. Run `pnpm course:build` after any change.

| Line | Meaning |
| --- | --- |
| `@section id \| Sanskrit \| Name \| Title \| Level` | Starts a section |
| `# Sanskrit \| Title \| Description` | Starts a unit |
| `> Title`, then plain lines | The unit's grammar guide |
| `w Sanskrit \| English \| icon` | A new word |
| `s Sanskrit \| English` | A sentence |
| `d ... [right/wrong/wrong] ... \| English` | Fill in the blank, right answer first |
| `c who \| Question \| English \| Right reply \| English \| Wrong \| Wrong` | A conversation |
| `t Title` | Starts the unit's story |
| `l who \| Sanskrit \| English` | A story line (`n` is the narrator) |
| `q Question \| Right \| Wrong \| Wrong` | A question about the line above |

`glosses.txt` holds the hints for word forms that aren't in a word list.
