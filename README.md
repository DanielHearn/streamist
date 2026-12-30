# Streamist

[![Deploy](https://github.com/DanielHearn/streamist/actions/workflows/static.yml/badge.svg)](https://github.com/DanielHearn/streamist/actions/workflows/static.yml)

**Watch multiple Twitch, YouTube and Kick live streams side by side.**

Streamist is a single-page web app for watching several live streams at once. Add streams from any of the three platforms, arrange them in a layout, follow a Twitch chat alongside them, and save the groups you watch most often as presets.

**Live app:** [danielhearn.co.uk/streamist](https://www.danielhearn.co.uk/streamist)

![Streamist showing several live streams in a grid](readme-assets/streamist1.jpg)

## Features

- **Multi-stream viewing** for Twitch, YouTube and Kick live streams.
- **Flexible layouts** for arranging streams on screen, with drag-and-drop reordering.
- **Twitch chat** alongside your streams. YouTube chat is not currently supported.
- **Quick add** by pasting a channel name, a live URL, or a YouTube channel ID.
- **Favorites** for channels you watch often.
- **Presets** that save a group of channels for one-click access.
- **Recent history** of the streams you have opened, with relative timestamps.
- **Shareable links.** The address bar keeps your streams, layout and chat setup, so copying the link shares your view.
- **Popular streams** to discover what is live right now.
- **Fullscreen**, copy-link and a compact interface for smaller screens.
- **Accessible.** Labelled controls, alert messages for input errors and an accessibility pass across the interface.
- **Multilingual.** The interface is available in dozens of languages.

## Adding streams

Paste any of these into the input at the top of the page:

| Platform | What to enter |
| --- | --- |
| Twitch | A channel name or channel URL |
| Kick | A channel name or channel URL |
| YouTube | A live video URL, or a channel ID (`UC...`) or `/channel/UC...` URL |

To embed a YouTube channel's current live stream, use its channel ID or `/channel/UC...` URL. Custom URLs and handles such as `@yogscast` are not channel IDs, so they cannot be embedded directly.

To open a set of channels straight from a link, list them in the `stream` parameter, separated by commas:

```
https://www.danielhearn.co.uk/streamist/?stream=channel1,channel2
```

These optional parameters set up the view. Any that are left out use the viewer's saved preferences.

| Parameter | Values |
| --- | --- |
| `layout` | `grid`, `columns`, `rows`, `spotlight`, `split` or `stacked` |
| `chat` | `left`, `right` or `off` |
| `chats` | Twitch channels to open chats for, separated by commas |
| `nav` | `hidden` to hide the interface (press Escape to show it) |

Opening a link applies its settings to that visit only. Once the viewer changes any setting, the whole view is saved as their preferences, including the settings that came from the link.

## Tech stack

- **Vue 3** with **Vuex 4** for state management
- **SCSS** for styling, with shared variables and mixins
- **Vue CLI** (webpack) for building and the development server
- **vuedraggable** for drag-and-drop reordering
- **date-fns** for relative timestamps in stream history
- **yup** for input validation
- **Jest** and **Vue Test Utils** for unit tests
- **ESLint** (flat config) for linting
- **Storybook 8** for developing and documenting components in isolation
- **GitHub Actions** to build and publish to GitHub Pages on every push to `master`

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run serve
```

Then open the local address the dev server prints.

## Scripts

| Command | Description |
| --- | --- |
| `npm run serve` | Start the development server with hot reloading |
| `npm run build` | Create a production build in `dist/` |
| `npm test` | Run the Jest unit tests |
| `npm run lint` | Lint the source code |
| `npm run storybook:serve` | Run Storybook for browsing components on port 6006 |
| `npm run storybook:build` | Build a static Storybook |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch |

## Project structure

```
src/
  js/
    components/   Vue components, grouped by feature (menus, streams, chat, inputs, ...)
    store/        Vuex store and its tests
    twitch/       Twitch embed and chat integration
    utilities/    Stream parsing and shared helpers
    validation/   Input validation rules
    languages/    Supported interface languages
  scss/           Global styles, variables and mixins
  stories/        Storybook entry points
public/           Static assets, favicons and the HTML shell
```

Each component lives in its own folder with its `.vue` file and its logic and styles, and many also have a Storybook story and unit tests alongside.

## Deployment

Pushes to `master` run the GitHub Actions workflow in [.github/workflows/static.yml](.github/workflows/static.yml). It installs dependencies, runs the production build and publishes `dist/` to GitHub Pages. Production builds use `/streamist/` as their base path.

## Contributing

Contributions are welcome, especially ones that improve functionality and the user experience.

- To propose a change, fork the repository and open a pull request.
- To request a feature or report a bug, open an issue.
