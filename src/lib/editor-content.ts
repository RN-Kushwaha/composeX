import { PlaceHolderImages } from '@/lib/placeholder-images';

const demoImage = PlaceHolderImages.find(img => img.id === 'composex-demo');

export const editorContent = {
    type: 'doc',
    content: [
      {
        type: 'heading',
        attrs: { level: 1 },
        content: [{ type: 'text', text: 'Welcome to ComposeX' }],
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is a demo of the ComposeX editor, a modern, elegant, and extendable rich text editor built with ',
          },
          {
            type: 'text',
            marks: [{ type: 'link', attrs: { href: 'https://tiptap.dev', target: '_blank' } }],
            text: 'Tiptap',
          },
          { type: 'text', text: ', ' },
          {
            type: 'text',
            marks: [{ type: 'link', attrs: { href: 'https://nextjs.org', target: '_blank' } }],
            text: 'Next.js',
          },
          { type: 'text', text: ', and ' },
          {
            type: 'text',
            marks: [{ type: 'link', attrs: { href: 'https://ui.shadcn.com/', target: '_blank' } }],
            text: 'shadcn/ui',
          },
          { type: 'text', text: '. ' },
        ],
      },
      {
        type: 'paragraph',
        content: [
            { type: 'text', text: "Start typing to see the magic happen. You can use the toolbar above to format your text, or use standard markdown shortcuts."}
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Features' }],
      },
      {
        type: 'bulletList',
        content: [
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Rich text formatting (bold, italic, etc.)' }],
              },
            ],
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Headings, lists, and blockquotes' }],
              },
            ],
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Image and link insertion with bubble menus' }],
              },
            ],
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Complex nested tables' }],
              },
            ],
          },
        ],
      },
      {
        type: 'image',
        attrs: {
          src: demoImage?.imageUrl || 'https://picsum.photos/seed/compose/800/400',
          alt: 'Abstract technology background',
          title: 'Placeholder Image',
        },
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Sample Table' }],
      },
      {
        type: 'table',
        content: [
          {
            type: 'tableRow',
            content: [
              {
                type: 'tableHeader',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Feature' }] }],
              },
              {
                type: 'tableHeader',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Status' }] }],
              },
              {
                type: 'tableHeader',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Notes' }] }],
              },
            ],
          },
          {
            type: 'tableRow',
            content: [
              {
                type: 'tableCell',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Dark/Light Mode' }] }],
              },
              {
                type: 'tableCell',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: '✅ Done' }] }],
              },
              {
                type: 'tableCell',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Use the toggle in the header' }] }],
              },
            ],
          },
          {
            type: 'tableRow',
            content: [
              {
                type: 'tableCell',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'AI Suggestions' }] }],
              },
              {
                type: 'tableCell',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: '🧪 Mocked' }] }],
              },
              {
                type: 'tableCell',
                content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Click the ✨ icon' }] }],
              },
            ],
          },
        ],
      },
    ],
  };
