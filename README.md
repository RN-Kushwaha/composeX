# ComposeX

ComposeX is a browser-based rich text editor for writing and laying out documents. It combines a Tiptap editor with tables, images, and multi-column sections, and lets you download your work as HTML or Tiptap JSON.

## Features

- Format text with headings, lists, blockquotes, links, and syntax-highlighted code blocks.
- Insert images from a URL or a local file, and edit their alt text.
- Create resizable tables, add or remove rows and columns, and merge or split cells.
- Build two-, three-, or four-column sections with custom background colors or images.
- Use contextual controls to edit links, images, tables, and column sections.
- Track word and character counts and switch between light, dark, and system themes.

## Local development

Use Node.js 20 or later and npm.

```bash
git clone https://github.com/RN-Kushwaha/composeX.git
cd composeX
npm ci
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) to use the editor. The editor starts with a sample document and runs without API keys.

### npm commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with Turbopack on port 9002. |
| `npm run typecheck` | Checks TypeScript types. |
| `npm run build` | Creates a production build. |
| `npm start` | Serves the production build on port 3000 by default. Run it after building. |

## Using the editor

Use the toolbar to format text or insert a table, image, or column section. Select the item you want to edit to see its contextual controls. To save a copy of your work, open the export menu in the header and choose **Export as HTML** or **Export as JSON**. The editor keeps changes in the current session, so export your work before refreshing or closing the page.

The **AI Style Suggestions** panel currently displays sample suggestions. The repository includes a [Genkit flow](src/ai/ai-suggest-styles.ts) for generating suggestions with Gemini.

## Project structure

| Path | Contents |
| --- | --- |
| [`src/app/`](src/app/) | Next.js routes, root layout, and global styles |
| [`src/components/compose-x/`](src/components/compose-x/) | Editor, toolbar, contextual menus, and custom Tiptap extensions |
| [`src/components/ui/`](src/components/ui/) | Shared UI components |
| [`src/lib/editor-content.ts`](src/lib/editor-content.ts) | Sample document loaded on startup |
| [`src/ai/`](src/ai/) | Genkit configuration and the style suggestion flow |
| [`docs/blueprint.md`](docs/blueprint.md) | Original design goals and feature ideas |

## Contributing

Fork the repository, create a branch, and open a pull request with a short explanation of the change and steps for trying it locally. Run `npm run typecheck` and `npm run build` before submitting. For visual changes, include a screenshot if it helps reviewers see the difference.

## Credits

ComposeX is maintained by [RN-Kushwaha](https://github.com/RN-Kushwaha/).

- [Tiptap](https://tiptap.dev/) and [ProseMirror](https://prosemirror.net/) for the editor framework.
- [Next.js](https://nextjs.org/), [React](https://react.dev/), and [TypeScript](https://www.typescriptlang.org/) for the application stack.
- [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/), and [Lucide](https://lucide.dev/) for styling, UI components, and icons.
- [Genkit](https://genkit.dev/) and [Google Gemini](https://ai.google.dev/) for the style suggestion flow.
- [Unsplash](https://unsplash.com/) for the sample document image.

## License

ComposeX is available under the [MIT License](LICENSE).

## Support

Use [GitHub Issues](https://github.com/RN-Kushwaha/composeX/issues) to report bugs, ask questions, or suggest improvements. For bug reports, include your browser, the steps to reproduce the issue, and what you expected to happen.

If ComposeX helps you, you can support its development by [buying RN-Kushwaha a coffee](https://www.buymeacoffee.com/RNkushwaha).

<a href="https://www.buymeacoffee.com/RNkushwaha">
  <img align="left" src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="50" width="210" alt="Buy RN-Kushwaha a coffee" />
</a>
