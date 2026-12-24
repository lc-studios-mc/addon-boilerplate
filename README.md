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

1. On the GitHub page, click **Code > Download ZIP**.
2. Extract the ZIP.
3. Open a terminal in the extracted folder.

### Setup

The setup script asks for basic project info and applies it to the project files.

```sh
node scripts/setup.js
```

### Next Steps

See [DEVELOPMENT.md](DEVELOPMENT.md) to link the packs to the game and start developing. It's
written to be kept in your project (if you want), while this README is meant to be replaced with
your own.
