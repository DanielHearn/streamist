## Streamist ![](https://travis-ci.org/DanielHearn/streamist.svg?branch=master)
### Multiple Twitch and YouTube live stream viewer

Live at www.danielhearn.co.uk/streamist

Built with VueJS, SCSS, webpack for workflow automation.
Hosted on github pages.
Production builds use `/streamist/` as their base path for GitHub Pages.

## Features
- Watch multiple Twitch and YouTube live streams
- Add YouTube live streams by pasting a live video URL or entering a channel ID
- Watch Twitch chats (YouTube chat is not currently supported)
- Recent channel history
- Favorite channels
- Channel presets -> For quick access to regularly watched groups of channels

YouTube video links should point to a live broadcast. To embed a channel's current live stream, enter its YouTube channel ID (for example, `UC...`) or use its `/channel/UC...` URL. Custom URLs and handles such as `@yogscast` are not channel IDs and cannot be embedded directly.

To specify a channel within the url use 'streamist/?stream=channel1,channel2' creating a list of the channels seperated with commas.

![Example image of app](readme-assets/streamist1.jpg)

## Dependencies
- vue draggable to handle model updating on list reorder with drag and drop.
- date fns for readable relative date for stream history.
- webpack for bundling and building

## Tasks
- 'npm run watch': Watch with webpack dev server
- 'npm run build': Build production files 
- 'npm run test': Run tests
- 'npm run deploy': Build and deploy dist to gh-pages branch

## Contributions

Contributions are welcome especially those which improve functionality and user experience.
To contribute please fork and send a pull request, to request a feature or report bugs please open an issue.
