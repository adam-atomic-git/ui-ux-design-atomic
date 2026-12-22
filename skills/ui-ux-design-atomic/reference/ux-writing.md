# Reference: UX writing

Pulled in by `create`, `refine` (copy pass) and `critique`. Copy bans (filler, exclamation marks, hype): `core.md`. Tics of generated copy: `real-choices.md`.
Analogy: road signs; read in one glance, at speed, by a stranger.

## Buttons and links
- Verb + object, saying the outcome: "Save changes", "Create account", "Download PDF". Never "OK", "Submit", "Yes / No", "Click here".
- Cancel that could be misread: "Keep editing".
- One meaning only: a verb that could be read another way gets the precise one ("Réserver une table").
- Name the destruction: "Delete", not "Remove", when it is permanent; show the count ("Delete 5 items").
- Link text makes sense alone ("View pricing plans").

## Errors
- Three answers: what happened, why, how to fix. "Email needs an @. Example: name@example.com", not "Invalid input".
- Never blame: "Enter a date like 31/12/2026", not "You entered an invalid date".
- Templates:
  - Format: "[Field] needs [format]. Example: [example]"
  - Missing: "Enter [what is missing]"
  - Permission: "You don't have access to [thing]. [What to do instead]"
  - Network: "Couldn't reach [thing]. Check your connection and [action]"
  - Server: "Something broke on our side. [Alternative action]"
- No humor in errors; the user is already annoyed.

## Empty, loading, success
- Empty: say it briefly, why filling it is worth it, one clear action. "No projects yet. Create your first one."
- Loading: specific ("Saving your draft…"), with a duration for long waits ("usually 30 seconds").
- Success: what happened, and what happens next if anything. Big wins may warm up; routine ones stay short.

## Confirmations
- Rare (undo first: `reference/interaction.md`).
- Name the item and the consequence: "Delete 'Project Alpha'? This can't be undone." Never "Are you sure?".
- Buttons repeat the action: "Delete project" / "Keep project".

## Voice and tone
- Voice is the brand, the same everywhere. Tone moves with the moment: calm on errors, serious on destructive actions, brief on success.
- Active voice: "We saved your file", not "Your file has been uploaded".
- The user's words, not internal jargon. Explain a technical term or drop it.
- Dates and times read, not decoded: "ven. 20 déc., 18:30", 24-hour clock in French; relative ("in 2 days") when closer than a week.

## One word per thing
- Pick one term per concept and keep it: Delete (not Remove / Trash), Settings (not Preferences / Options), Sign in (not Log in), Create (not Add / New).
- Keep a short glossary in the project's design memory (`memory.md`) when terms start to drift.

## Help text
- Adds something the label does not: "You can change this later in Settings", not "This is the username field".
- Short; links to docs when more is needed.

## Translation
- French: narrow no-break space before ; ! ?, no-break space before : and inside « », real … (`scripts/check.mjs` flags misses).
- Leave room: French +20 %, German +30 %, Finnish up to +40 %. Test the longest language.
- Whole sentences as one string (word order changes); numbers apart ("New messages: 3"); no abbreviations ("5 minutes ago").
- Tell translators where the string appears.

## Accessible copy
- Alt text gives the information ("Revenue up 40 % in Q4"), not the picture ("Chart"); decorative images `alt=""`.
- Icon-only buttons get an `aria-label` that says the action.

## Check
- Each string understood without context, says what to do next, as short as clear allows, same term as everywhere else.
