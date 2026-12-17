"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Link } from '@tiptap/extension-link';
import { Image } from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { Placeholder } from '@tiptap/extension-placeholder';
import { CharacterCount } from '@tiptap/extension-character-count';
import { Color } from '@tiptap/extension-color';
import TextStyle from '@tiptap/extension-text-style';
import { Highlight } from '@tiptap/extension-highlight';
import { Superscript } from '@tiptap/extension-superscript';
import { Subscript } from '@tiptap/extension-subscript';
import { TextAlign } from '@tiptap/extension-text-align';
import { CodeBlockLowlight } from '@tiptap/extension-code-block-lowlight';
import { createLowlight } from 'lowlight';
import css from 'highlight.js/lib/languages/css';
import js from 'highlight.js/lib/languages/javascript';
import ts from 'highlight.js/lib/languages/typescript';
import html from 'highlight.js/lib/languages/xml';
import { useState, useCallback } from 'react';


import { MenuBar } from '@/components/compose-x/menu-bar';
import { Separator } from '@/components/ui/separator';
import { editorContent } from '@/lib/editor-content';
import { ThemeToggle } from './theme-toggle';
import { BubbleMenus } from './bubble-menus';
import { Button } from '../ui/button';
import { Code, Download, FileJson, FileText, Sparkles } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '../ui/sheet';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useToast } from '@/hooks/use-toast';
import { Columns, Column, columnContent } from '@/components/compose-x/columns-extension';
import { TableStyles } from './table-styles-extension';
import { ImageOptionsModal } from './image-options-modal';

const lowlight = createLowlight({ html, css, js, ts });

const CustomTableCell = TableCell.extend({
    addAttributes() {
      return {
        ...this.parent?.(),
        backgroundColor: {
          default: null,
          parseHTML: element => element.getAttribute('data-background-color'),
          renderHTML: attributes => {
            if (!attributes.backgroundColor) {
              return {};
            }
            return {
              'data-background-color': attributes.backgroundColor,
              style: `background-color: ${attributes.backgroundColor}`,
            }
          },
        },
      }
    },
});

const CustomTable = Table.extend({
    addAttributes() {
        return {
            ...this.parent?.(),
            borderOuter: { default: true },
            borderRows: { default: true },
            borderCols: { default: true },
        }
    }
})


function AppHeader({ editor, onImageModalOpen }: { editor: any, onImageModalOpen: () => void }) {
    const { toast } = useToast();

    if (!editor) return null;

    const exportToHtml = () => {
        const html = editor.getHTML();
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'content.html';
        a.click();
        URL.revokeObjectURL(url);
        toast({
            title: 'Export Successful',
            description: 'Your content has been downloaded as an HTML file.',
        });
    };

    const exportToJson = () => {
        const json = editor.getJSON();
        const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'content.json';
        a.click();
        URL.revokeObjectURL(url);
        toast({
            title: 'Export Successful',
            description: 'Your content has been downloaded as a JSON file.',
        });
    };

    return (
        <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
            <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
                <div className="flex items-center gap-4">
                    <Code className="h-6 w-6" />
                    <h1 className="font-headline text-2xl font-bold">ComposeX</h1>
                </div>

                <div className="flex flex-1 items-center justify-end space-x-2">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Sparkles className="h-5 w-5" />
                                <span className="sr-only">AI Style Suggestions</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle>AI Style Suggestions</SheetTitle>
                                <SheetDescription>
                                    Here are some AI-powered suggestions to improve your document's style and readability.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="grid gap-4 py-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">Heading Contrast</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">Consider increasing the font size of your H2 headings for better hierarchy.</p>
                                        <Button size="sm" className="mt-2">Apply</Button>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">Color Palette</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">A slightly lighter background for blockquotes could improve readability.</p>
                                        <Button size="sm" className="mt-2">Apply</Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </SheetContent>
                    </Sheet>
                    
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Download className="h-5 w-5" />
                                <span className="sr-only">Export content</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={exportToHtml}>
                                <FileText className="mr-2 h-4 w-4" />
                                <span>Export as HTML</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={exportToJson}>
                                <FileJson className="mr-2 h-4 w-4" />
                                <span>Export as JSON</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}

function AppFooter({ editor }: { editor: any }) {
    if (!editor) return null;

    return (
        <footer className="sticky bottom-0 z-40 w-full border-t bg-background/80 backdrop-blur-sm">
            <div className="container flex h-10 items-center justify-end">
                <div className="text-sm text-muted-foreground">
                    {editor.storage.characterCount.characters()} characters
                    {' / '}
                    {editor.storage.characterCount.words()} words
                </div>
            </div>
        </footer>
    );
}

export function ComposeXApp() {
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                history: true,
                codeBlock: false, // We are using CodeBlockLowlight instead
            }),
            Placeholder.configure({
                placeholder: 'Start writing your masterpiece...',
            }),
            Link.configure({
                openOnClick: false,
                autolink: true,
            }),
            Image.configure({
                inline: false,
            }),
            CustomTable.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            CustomTableCell,
            CharacterCount,
            Columns,
            Column,
            columnContent,
            TextStyle,
            Color,
            Highlight,
            Superscript,
            Subscript,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            CodeBlockLowlight.configure({
                lowlight,
            }),
            TableStyles,
        ],
        content: editorContent,
        editorProps: {
            attributes: {
                class:
                    'prose prose-sm dark:prose-invert max-w-none w-full',
            },
        },
    });

    const handleImageModalOpen = useCallback(() => {
        setIsImageModalOpen(true);
    }, []);

    const handleImageModalClose = useCallback(() => {
        setIsImageModalOpen(false);
    }, []);

    const handleImageInsert = useCallback((attrs: { src: string; alt?: string; title?: string; width?: string; height?: string }) => {
        if (attrs.src) {
            editor?.chain().focus().setImage({ 
                src: attrs.src,
                alt: attrs.alt,
                title: attrs.title
            }).run();

            // This is a bit of a hack, but we need to find the image we just inserted and update its width/height
            // Tiptap's setImage doesn't support setting width/height directly in the command
            if (attrs.width || attrs.height) {
                setTimeout(() => {
                    if (!editor.isDestroyed) {
                        const { state } = editor;
                        const { selection } = state;
                        const { $from } = selection;
                        state.doc.nodesBetween($from.pos - 2, $from.pos, (node, pos) => {
                             if (node.type.name === 'image') {
                                if (node.attrs.src === attrs.src) {
                                    editor.chain().focus().setNodeSelection(pos).updateAttributes('image', { width: attrs.width, height: attrs.height }).run();
                                    return false; // stop searching
                                }
                            }
                        });
                    }
                }, 100);
            }
        }
        handleImageModalClose();
    }, [editor, handleImageModalClose]);

    if (!editor) {
        return null;
    }

    return (
        <div className="flex flex-col min-h-dvh">
            <AppHeader editor={editor} onImageModalOpen={handleImageModalOpen} />
             <ImageOptionsModal
                isOpen={isImageModalOpen}
                onClose={handleImageModalClose}
                onInsert={handleImageInsert}
                editor={editor}
            />
            <div className="flex-1 w-full flex flex-col items-center py-12 px-4">
                <div className="w-full max-w-4xl">
                    {editor && <MenuBar editor={editor} onImageModalOpen={handleImageModalOpen} />}
                    <Separator />
                </div>
                <div className="flex-1 w-full max-w-4xl pt-4">
                    {editor && <BubbleMenus editor={editor} onImageModalOpen={handleImageModalOpen} />}
                    <div className="border rounded-lg">
                        <EditorContent editor={editor} />
                    </div>
                </div>
            </div>
            <AppFooter editor={editor} />
        </div>
    );
}
