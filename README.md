# GitHub Update Branch Alert

A Chrome extension that adds a confirmation alert before updating branches on GitHub pull requests.

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `github-update-branch-alert` directory
5. The extension should now be active

## Usage

When viewing a GitHub pull request, clicking the "Update branch" button will now show a confirmation alert asking "Are you sure you want to update the branch?"

- Click "OK" to proceed with the update
- Click "Cancel" to abort the operation

## Files

- `manifest.json` - Chrome extension configuration
- `content.js` - Script that intercepts the update branch button
- `README.md` - This file

## Notes

The extension currently references icon files (`icon48.png` and `icon128.png`) in the manifest. These are optional but recommended:
- Create a 48x48px icon and save as `icon48.png`
- Create a 128x128px icon and save as `icon128.png`
- Or remove the "icons" section from `manifest.json` if you don't want to add icons

The extension will work without icons, but Chrome may show a default placeholder.
