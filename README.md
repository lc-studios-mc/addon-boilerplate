# Add-On Boilerplate

Template repository for Minecraft Bedrock add-ons.

## Philosophy

- **Minimal:** only the essentials.
- **No build step:** the game loads your files directly through [symlinks](DEVELOPMENT.md#setup).
- **Plain JavaScript:** scripts are type-checked through JSDoc, with no TypeScript to compile.

## Getting Started

### Prerequisites

- Node.js 24+

### Download

Either:

- Click **Code > Download ZIP** on the GitHub page, then extract the ZIP.
- Click **Use this template > Create a new repository** on the GitHub page, then clone your new
  repository.

Then open a terminal in the project folder.

### Setup

The setup script asks for basic project info and applies it to the project files.

```sh
node scripts/setup.js
```

### Next Steps

See [DEVELOPMENT.md](DEVELOPMENT.md) to link the packs to the game and start developing. It's
written to be kept in your project (if you want), while this README is meant to be replaced with
your own.
