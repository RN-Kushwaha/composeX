"use client"

import { useState, useEffect, useCallback, ChangeEvent } from 'react';
import type { Editor } from '@tiptap/react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload } from 'lucide-react';

interface ImageOptionsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onInsert: (attrs: { src: string; alt?: string; title?: string; width?: string; height?: string }) => void;
    editor: Editor;
}

export function ImageOptionsModal({ isOpen, onClose, onInsert, editor }: ImageOptionsModalProps) {
    const [activeTab, setActiveTab] = useState("url");
    const [url, setUrl] = useState('');
    const [alt, setAlt] = useState('');
    const [title, setTitle] = useState('');
    const [width, setWidth] = useState('');
    const [height, setHeight] = useState('');
    const [file, setFile] = useState<File | null>(null);

    const isEditing = editor.isActive('image');

    useEffect(() => {
        if (isOpen && isEditing) {
            const attrs = editor.getAttributes('image');
            setUrl(attrs.src || '');
            setAlt(attrs.alt || '');
            setTitle(attrs.title || '');
            setWidth(attrs.width || '');
            setHeight(attrs.height || '');
        } else if (isOpen) {
            // Reset form when opening for new image
            setUrl('');
            setAlt('');
            setTitle('');
            setWidth('');
            setHeight('');
            setFile(null);
        }
    }, [isOpen, isEditing, editor]);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);

            // Pre-fill alt text from filename
            const fileNameWithoutExtension = selectedFile.name.split('.').slice(0, -1).join('.');
            setAlt(fileNameWithoutExtension);

            const reader = new FileReader();
            reader.onload = (event) => {
                const dataUrl = event.target?.result as string;
                setUrl(dataUrl);

                // Create an image element to get dimensions
                const img = new window.Image();
                img.onload = () => {
                    setWidth(img.naturalWidth.toString());
                    setHeight(img.naturalHeight.toString());
                };
                img.src = dataUrl;
            };
            reader.readAsDataURL(selectedFile);
        }
    };
    
    const handleSubmit = useCallback(() => {
        if (isEditing) {
            editor.chain().focus().updateAttributes('image', { src: url, alt, title, width, height }).run();
            onClose();
        } else {
            onInsert({ src: url, alt, title, width, height });
        }
    }, [url, alt, title, width, height, isEditing, editor, onInsert, onClose]);

    // Reset fields when dialog closes
    const handleOpenChange = (open: boolean) => {
        if (!open) {
            onClose();
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                    <DialogTitle>{isEditing ? 'Edit Image' : 'Insert Image'}</DialogTitle>
                </DialogHeader>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    {!isEditing && (
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="url">From URL</TabsTrigger>
                            <TabsTrigger value="upload">Upload</TabsTrigger>
                        </TabsList>
                    )}
                    <TabsContent value="url">
                         <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="url" className="text-right">URL</Label>
                                <Input id="url" value={url} onChange={(e) => setUrl(e.target.value)} className="col-span-3" placeholder="https://example.com/image.png"/>
                            </div>
                        </div>
                    </TabsContent>
                    <TabsContent value="upload">
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="upload-input" className="text-right">File</Label>
                                <div className="col-span-3">
                                     <label htmlFor="upload-input" className="cursor-pointer flex items-center gap-2 text-sm text-muted-foreground">
                                        <Upload className="h-4 w-4" />
                                        <span>{file ? file.name : "Choose a file..."}</span>
                                    </label>
                                    <Input id="upload-input" type="file" onChange={handleFileChange} className="sr-only" accept="image/*" />
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>

                <div className="grid gap-4 pt-4 border-t">
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="alt" className="text-right">Alt Text</Label>
                        <Input id="alt" value={alt} onChange={(e) => setAlt(e.target.value)} className="col-span-3" placeholder="Description for screen readers"/>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="title" className="text-right">Title</Label>
                        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" placeholder="Text to show on hover"/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div className="grid grid-cols-2 items-center gap-2">
                            <Label htmlFor="width" className="text-right">Width</Label>
                            <Input id="width" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="auto"/>
                        </div>
                         <div className="grid grid-cols-2 items-center gap-2">
                            <Label htmlFor="height" className="text-right">Height</Label>
                            <Input id="height" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="auto"/>
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button type="button" onClick={handleSubmit}>
                        {isEditing ? 'Update Image' : 'Insert Image'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}