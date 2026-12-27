# <img src="public/favicon.svg" width="32" height="32" alt=""> Omamori

[![Test](https://github.com/thirota/omamori/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/thirota/omamori/actions/workflows/test.yml)

[日本語](README.md) | **English**

Quiet reassurance for everyone living with everyday worries.

---

## Introduction

**Omamori** began with a wish to bring even a small sense of "quiet reassurance" to people living amidst busyness, loneliness, or an unsettled mind.

This project is an attempt to give shape to something I myself truly need right now.

## Mission

> Quietly, yet surely.
>
> Gently staying by your side,<br>
> an app like a small charm.

---

## Current Features

[Use Omamori](https://omamori.thiro.workers.dev)

Displays in Japanese or English based on your browser's language settings (defaults to English if neither matches).

### Word Omamori

Delivers words that gently stay close to your heart.

Displays one quote at random on startup from a collection of 8 quotes. You can switch to a different quote from the previous one using the "Another quote" button.

### Breathing Omamori

Visually guides you through calm breathing.

From the "Take a breath" button, you can use a 1-minute breathing guide with a 6-second exhale and 4-second inhale. There is no need to force yourself to match the rhythm, and you can stop at any time.

## Development

The deployment target is the `public/` directory. There is no build step; Cloudflare Workers Static Assets serves this directory according to the configuration in `wrangler.jsonc`. For Workers Builds, leave the build command blank and set the deploy command to `npx wrangler deploy`.

Node.js 22.12.0 or later is required for running locally, testing, and verifying configuration with Wrangler. Python 3 is also required for running locally and testing. Python 3 is used only to start the standard HTTP server and is not needed in production. Install the dependencies:

```sh
npm ci
npx playwright install chromium
```

To preview the app locally, run the following and open http://localhost:4173/:

```sh
npm start
```

You can run unit tests and E2E tests with the following command:

```sh
npm run test:all
```

To verify the Wrangler configuration with a dry run, run the following. The command to create a Workers Preview is `npx wrangler preview`. `previews` is left empty because the app uses static assets only, with no additional Bindings or Worker scripts. `preview_urls` is a separate setting that enables `workers.dev` URLs for each deployment and is omitted as it is not needed to create Workers Previews. Cloudflare integration, previews, and automatic production deployment were implemented and verified in Issue #7 ([implementation results and completion report (in Japanese)](https://github.com/thirota/omamori/issues/7#issuecomment-7433944758)).

```sh
npx wrangler deploy --dry-run
npx wrangler preview
```

---

## License

This project is provided under the [MIT License](LICENSE).

---

## Acknowledgments

This project was born from personal experience, family memories, the support of friends and colleagues,  
and respect for everyone living each day with all their heart.
