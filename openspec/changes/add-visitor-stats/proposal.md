# Proposal

## Why

There is no way to tell how people find the live whisky app or where they come from. Simple cookieless statistics answer that without a consent banner.

## What Changes

- Add the GoatCounter script to the app
- Add the `CNAME` file to the build so that redeploying does not remove the custom domain
- No Google Analytics, cookie banner, per-view tracking or custom events

## Capabilities

### New Capabilities
- `whisky/analytics`: what visitor statistics the app records

### Modified Capabilities
<!-- none -->

## Impact

- `index.html`: one script tag
- `public/CNAME`: new file
- `dist/` and the `gh-pages` branch: rebuilt and redeployed
- External: needs a free GoatCounter account; the live app sends visit data to GoatCounter
