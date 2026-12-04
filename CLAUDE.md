# Writing user-facing text (every language, since 2026-12-04)

The founder's rule, given for Turkish and extended by the founder to every language the same day. It is
very important: it applies to all web site work.

**Problem:** Text written by taste uses words that users do not know or do not search for.

**How:** Before you write a text, check search autocomplete and a word-frequency list for each key word,
in the language of the text. Use the form that people use most, in short and plain sentences. Put the
evidence in the commit.

## What it covers

Every text a visitor reads, in every locale of this site: blog posts, pages, titles, meta descriptions,
headings, buttons, i18n strings, image alt text. Each language is checked on its own; never carry a word
choice over from the English version.

## Steps

1. List the key words of the text: the topic term, the words in the title and headings, and any word a
   reader could know under another name (native word vs loanword, formal vs everyday, spelling variants).
2. Search autocomplete, in the text's language and main country:
   `curl -s 'https://suggestqueries.google.com/complete/search?client=firefox&hl=<lang>&gl=<country>&q=<word>'`
   Try each candidate form. A form that autocomplete does not complete is a form people do not search for.
3. Word-frequency list for the same language, for example
   `https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/<lang>/<lang>_50k.txt`
   (or the `wordfreq` Python package). Compare the rank of each candidate form.
4. Use the form people use most. When autocomplete and the frequency list disagree, autocomplete wins for
   titles and headings (it is what people search), the frequency list wins for body text (it is what
   people know).
5. Write short, plain sentences: one idea per sentence, everyday words, no jargon without a plain
   explanation next to it.
6. Put the evidence in the commit message: for each key word, the candidate forms, what autocomplete
   returned, the frequency rank, and the form you chose. For a batch, commit an evidence file next to the
   change and name it in the message.

## Limits

- Do not change facts, numbers, sources, or what the app is said to do. This rule changes words, not claims.
- Keep verified product and operating-system labels exactly as they appear on the device.
- Keep the slug and URL of a published page unless the founder asks for a change.
- If a check could not be run (endpoint blocked, no list for the language), say so in the commit. Never
  write evidence you did not collect.

## Rewriting existing posts

Haiku writes, Opus 5.5 checks each rewrite against this rule and against the original's facts, and the
coordinating session (Fable) accepts or sends it back.
