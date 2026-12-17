"use client"

import type { Editor } from '@tiptap/react';
import { BubbleMenu } from '@tiptap/react';
import { useCallback, useRef, useState } from 'react';
import { Link, Trash2, Image as ImageIcon, Unlink, Pilcrow, Combine, Split, Trash, CornerUpLeft, CornerUpRight, Columns, Rows, Settings2, Palette, Image as ImageLucide, Trash2 as Trash2Lucide, AlignLeft, AlignCenter, AlignRight, AlignJustify, CaseSensitive, Minus, Border, AppWindow, Columns3, Rows3 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Toggle } from '../ui/toggle';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Label } from '@/components/ui/label';

type BubbleMenusProps = {
  editor: Editor;
  onImageModalOpen: () => void;
};

export function BubbleMenus({ editor, onImageModalOpen }: BubbleMenusProps) {
  return (
    <>
      <TextBubbleMenu editor={editor} />
      <LinkBubbleMenu editor={editor} />
      <TableBubbleMenu editor={editor} />
      <ImageBubbleMenu editor={editor} onImageModalOpen={onImageModalOpen} />
      <ColumnsBubbleMenu editor={editor} />
    </>
  );
}

const TextBubbleMenu = ({ editor }: { editor: Editor }) => {
  return (
    <BubbleMenu
      editor={editor}
      tippyOptions={{ duration: 100 }}
      shouldShow={({ editor, view, state, from, to }) => {
        const { doc, selection } = state;
        const { empty } = selection;
        const isLinkActive = editor.isActive('link');

        if (empty || isLinkActive) {
          return false;
        }

        let isTextSelection = false;
        doc.nodesBetween(from, to, (node) => {
          if (node.isText) {
            isTextSelection = true;
          }
        });
        
        return isTextSelection;
      }}
      className="flex items-center gap-1 rounded-lg border bg-card p-1 shadow-md"
    >
        <Toggle
            size="sm"
            pressed={editor.isActive({ textAlign: 'left' })}
            onPressedChange={() => editor.chain().focus().setTextAlign('left').run()}
        >
            <AlignLeft className="h-4 w-4" />
        </Toggle>
        <Toggle
            size="sm"
            pressed={editor.isActive({ textAlign: 'center' })}
            onPressedChange={() => editor.chain().focus().setTextAlign('center').run()}
        >
            <AlignCenter className="h-4 w-4" />
        </Toggle>
        <Toggle
            size="sm"
            pressed={editor.isActive({ textAlign: 'right' })}
            onPressedChange={() => editor.chain().focus().setTextAlign('right').run()}
        >
            <AlignRight className="h-4 w-4" />
        </Toggle>
    </BubbleMenu>
  );
};


const LinkBubbleMenu = ({ editor }: { editor: Editor }) => {
    const [isEditing, setIsEditing] = useState(false);
    const linkUrlRef = useRef<HTMLInputElement>(null);

    const handleSetLink = useCallback(() => {
        const url = linkUrlRef.current?.value;
        if (url) {
            editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
            setIsEditing(false);
        }
    }, [editor]);

    return (
        <BubbleMenu
            editor={editor}
            tippyOptions={{ duration: 100 }}
            shouldShow={({ editor }) => editor.isActive('link')}
            className="flex items-center gap-2 rounded-lg border bg-card p-1 shadow-md"
        >
            {isEditing ? (
                <div className="flex items-center gap-2 p-1">
                    <Input
                        ref={linkUrlRef}
                        type="url"
                        placeholder="Enter URL"
                        defaultValue={editor.getAttributes('link').href}
                        className="h-8"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSetLink();
                            if (e.key === 'Escape') setIsEditing(false);
                        }}
                    />
                    <Button size="sm" onClick={handleSetLink}>
                        Set
                    </Button>
                </div>
            ) : (
                <>
                    <Button variant="ghost" size="sm" className="gap-2" onClick={() => setIsEditing(true)}>
                        <Link className="h-4 w-4" />
                        <span>Edit Link</span>
                    </Button>
                    <Separator orientation="vertical" className="h-6" />
                    <Button variant="ghost" size="sm" className="gap-2" onClick={() => editor.chain().focus().unsetLink().run()}>
                        <Unlink className="h-4 w-4" />
                        <span>Remove Link</span>
                    </Button>
                </>
            )}
        </BubbleMenu>
    );
};


const TableBubbleMenu = ({ editor }: { editor: Editor }) => {
    const attrs = editor.getAttributes('table');
    
    return (
      <BubbleMenu
        editor={editor}
        tippyOptions={{ duration: 100, placement: 'bottom' }}
        shouldShow={({ editor }) => editor.isActive('table')}
        className="flex flex-wrap items-center gap-1 rounded-lg border bg-card p-1 shadow-md"
      >
        <TooltipProvider>
            <Toggle
                size="sm"
                pressed={attrs.borderOuter}
                onPressedChange={(pressed) => editor.chain().focus().updateAttributes('table', { borderOuter: pressed }).run()}
            >
                <Tooltip>
                    <TooltipTrigger asChild><AppWindow className="h-4 w-4" /></TooltipTrigger>
                    <TooltipContent>Toggle Outer Border</TooltipContent>
                </Tooltip>
            </Toggle>
            <Toggle
                size="sm"
                pressed={attrs.borderRows}
                onPressedChange={(pressed) => editor.chain().focus().updateAttributes('table', { borderRows: pressed }).run()}
            >
                <Tooltip>
                    <TooltipTrigger asChild><Rows3 className="h-4 w-4" /></TooltipTrigger>
                    <TooltipContent>Toggle Row Borders</TooltipContent>
                </Tooltip>
            </Toggle>
            <Toggle
                size="sm"
                pressed={attrs.borderCols}
                onPressedChange={(pressed) => editor.chain().focus().updateAttributes('table', { borderCols: pressed }).run()}
            >
                <Tooltip>
                    <TooltipTrigger asChild><Columns3 className="h-4 w-4" /></TooltipTrigger>
                    <TooltipContent>Toggle Column Borders</TooltipContent>
                </Tooltip>
            </Toggle>

            <Separator orientation="vertical" className="h-6" />

            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Palette className="h-4 w-4" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-40 p-1">
                    <Input
                        type="color"
                        onInput={(event) => editor.chain().focus().setCellAttribute('backgroundColor', (event.target as HTMLInputElement).value).run()}
                        defaultValue="#000000"
                        className="w-full h-8 p-1"
                    />
                </PopoverContent>
            </Popover>
            <Separator orientation="vertical" className="h-6" />
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().addColumnBefore().run()}><Columns className="h-4 w-4 rotate-90" /></Button>
                </TooltipTrigger>
                <TooltipContent>Add Column Before</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().addColumnAfter().run()}><Columns className="h-4 w-4 rotate-90" /></Button>
                </TooltipTrigger>
                <TooltipContent>Add Column After</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().deleteColumn().run()}><Trash2 className="h-4 w-4" /></Button>
                </TooltipTrigger>
                <TooltipContent>Delete Column</TooltipContent>
            </Tooltip>
            <Separator orientation="vertical" className="h-6" />
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().addRowBefore().run()}><Rows className="h-4 w-4" /></Button>
                </TooltipTrigger>
                <TooltipContent>Add Row Before</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().addRowAfter().run()}><Rows className="h-4 w-4" /></Button>
                </TooltipTrigger>
                <TooltipContent>Add Row After</TooltipContent>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().deleteRow().run()}><Trash2 className="h-4 w-4" /></Button>
                </TooltipTrigger>
                <TooltipContent>Delete Row</TooltipContent>
            </Tooltip>
            <Separator orientation="vertical" className="h-6" />
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().mergeOrSplit().run()}><Combine className="h-4 w-4" /></Button>
                </TooltipTrigger>
                <TooltipContent>Merge/Split Cells</TooltipContent>
            </Tooltip>
            <Separator orientation="vertical" className="h-6" />
            <Tooltip>
                <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => editor.chain().focus().deleteTable().run()}><Trash className="h-4 w-4" /></Button>          
                </TooltipTrigger>
                <TooltipContent>Delete Table</TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </BubbleMenu>
    );
  };


const ImageBubbleMenu = ({ editor, onImageModalOpen }: { editor: Editor, onImageModalOpen: () => void }) => {
    return (
        <BubbleMenu
            editor={editor}
            tippyOptions={{ duration: 100 }}
            shouldShow={({ editor }) => editor.isActive('image')}
            className="flex items-center gap-2 rounded-lg border bg-card p-1 shadow-md"
        >
            <Button variant="ghost" size="sm" className="gap-2" onClick={onImageModalOpen}>
                <Settings2 className="h-4 w-4" />
                <span>Edit Image</span>
            </Button>
        </BubbleMenu>
    );
};

const ColumnsBubbleMenu = ({ editor }: { editor: Editor }) => {
    const [backgroundColor, setBackgroundColor] = useState('');
    const [backgroundImage, setBackgroundImage] = useState('');

    const handleUpdate = useCallback(() => {
        const newAttributes: any = {};
        if (backgroundColor) {
            newAttributes.backgroundColor = backgroundColor;
        }
        if (backgroundImage) {
            newAttributes.backgroundImage = `url(${backgroundImage})`;
        }
        editor.chain().focus().updateAttributes('columns', newAttributes).run();
    }, [editor, backgroundColor, backgroundImage]);
    
    return (
        <BubbleMenu
            editor={editor}
            tippyOptions={{ duration: 100 }}
            shouldShow={({ editor }) => editor.isActive('columns')}
            className="flex items-center gap-1 rounded-lg border bg-card p-1 shadow-md"
        >
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Settings2 className="h-4 w-4" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-96">
                    <div className="grid gap-4">
                        <h4 className="font-medium leading-none">Section Settings</h4>
                        <div className="grid gap-2">
                            <Label htmlFor="bg-color">Background Color</Label>
                            <div className="flex items-center gap-2">
                                <Input
                                    id="bg-color"
                                    type="color"
                                    value={backgroundColor}
                                    onChange={(e) => setBackgroundColor(e.target.value)}
                                    className="p-1 h-8 w-14"
                                />
                                <Input
                                    type="text"
                                    value={backgroundColor}
                                    onChange={(e) => setBackgroundColor(e.target.value)}
                                    placeholder="#ffffff"
                                    className="h-8"
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="bg-image">Background Image URL</Label>
                            <Input
                                id="bg-image"
                                value={backgroundImage}
                                onChange={(e) => setBackgroundImage(e.target.value)}
                                placeholder="https://example.com/image.png"
                                className="h-8"
                            />
                        </div>
                        <Button onClick={handleUpdate} size="sm">Update Section</Button>
                    </div>
                </PopoverContent>
            </Popover>
            <Separator orientation="vertical" className="h-6" />
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                         <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => editor.chain().focus().deleteNode('columns').run()}
                        >
                            <Trash2Lucide className="h-4 w-4" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Delete Section</TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </BubbleMenu>
    );
};
    