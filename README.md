# Add-On Boilerplate

Template repository for Minecraft Bedrock add-ons.

## Philosophy

- **Minimal:** only the essentials.
- **No build step:** the game loads your files directly through [symlinks](#link).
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

### Link

Linking creates symlinks to your packs in the game's `com.mojang` folder, so the game always sees
your latest edits.

1. Create a `.env` file in the project folder with the path to your `com.mojang` folder:

   ```env
   COM_MOJANG="/path/to/com.mojang"
   ```

2. Link the packs:

   ```sh
   npm run link
   ```

To remove the links, run `npm run unlink`.
