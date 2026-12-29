# Breakthrough

Finding unknown unknowns.

Breakthrough shows you two things and asks if you want to mix them. Press the button and they turn into something new. A big percentage shows how close that mix got to an unknown unknown.

## How the percentage works

| Check | Worth |
| --- | --- |
| Surprise: it is not what most people would guess | 40% |
| Works: people would really want it | 30% |
| Nobody did it: a web search does not find it | 30% |

At 100%, a crowd cheers and the idea is saved. A web search can miss things, so 100% means "nobody we could find."

- You can use random pairs or put in your own two things.
- The same pair is never mixed twice.
- An app builder is behind a button at the bottom of the page.

## Two versions

- **The website** (`public/` and `api/`): anybody can use it. The owner pays for the mixes. Saved ideas stay in each visitor's own browser.
- **The Claude version** (`claude/`): runs as a Claude artifact, and also has an app builder.

| File | What it does |
| --- | --- |
| `public/index.html` | the page |
| `public/mix.js` | the cards, the percentage, the saving and the cheering |
| `api/mix.js` | asks Claude, on the server, so the key stays secret |

There is no build step, no database and nothing to install.

## Putting the website online

1. In the [Claude Console](https://platform.claude.com), buy a small amount of credits and leave auto-reload **off**. When the credits run out, mixing stops and nothing more is charged.
2. Make an API key there. Never put it in these files or in a chat.
3. In [Vercel](https://vercel.com/new), import this repository.
4. Add an environment variable called `ANTHROPIC_API_KEY`, paste the key as its value, and deploy.

Two settings are optional: `MIXES_PER_PERSON` (8 a day) and `MIXES_PER_DAY` (60). They are counted in memory, so they are only rough. The prepaid credits are the real limit.

If the key is missing, the page still opens and says that mixing isn't switched on yet.
