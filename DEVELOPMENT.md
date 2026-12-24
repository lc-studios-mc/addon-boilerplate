# Development

## Prerequisites

- Node.js 24+

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file in the project folder with the path to your `com.mojang` folder:

   ```env
   COM_MOJANG="/path/to/com.mojang"
   ```

3. Link the packs:

   ```sh
   npm run link
   ```

Linking creates symlinks to the packs in the game's `com.mojang` folder, so the game always sees
your latest edits. To remove the links, run `npm run unlink`.

## Common Tasks

Check types:

```sh
npm run typecheck
```

Format the code:

```sh
npm run format
```

Create a `.mcaddon` file in `dist`:

```sh
npm run pack
```
