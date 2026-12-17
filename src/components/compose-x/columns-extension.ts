"use client";

import { Node, mergeAttributes } from '@tiptap/core';

declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        columns: {
            insertColumns: (options?: { cols: number }) => ReturnType;
            setColumns: (options: { cols: number }) => ReturnType;
        };
    }
}

export const Columns = Node.create({
    name: 'columns',
    group: 'block',
    defining: true,
    content: 'column+',

    addAttributes() {
        return {
            cols: {
                default: 2,
            },
            style: {
                default: null
            },
            backgroundColor: {
                default: null,
                parseHTML: element => element.style.backgroundColor,
                renderHTML: attributes => {
                    if (!attributes.backgroundColor) {
                        return {};
                    }
                    return { style: `background-color: ${attributes.backgroundColor}` };
                },
            },
            backgroundImage: {
                default: null,
                parseHTML: element => element.style.backgroundImage,
                renderHTML: attributes => {
                    if (!attributes.backgroundImage) {
                        return {};
                    }
                    return { style: `background-image: ${attributes.backgroundImage}` };
                },
            },
        };
    },
    
    parseHTML() {
        return [{ tag: 'div[data-type="columns"]' }];
    },

    renderHTML({ HTMLAttributes }) {
        const { cols, ...rest } = HTMLAttributes;
        const style = `grid-template-columns: repeat(${cols}, 1fr); background-color: ${HTMLAttributes.backgroundColor}; background-image: ${HTMLAttributes.backgroundImage};`;
        return ['div', mergeAttributes(rest, { 'data-type': 'columns', class: 'columns-grid', style }), 0];
    },

    addCommands() {
        return {
            insertColumns: ({ cols } = { cols: 2 }) => ({ chain }) => {
                return chain()
                    .insertContent({
                        type: this.name,
                        attrs: { cols },
                        content: Array.from({ length: cols }, () => ({
                            type: 'column',
                            content: [{ type: 'columnContent', content: [{type: 'paragraph'}] }],
                        })),
                    })
                    .run();
            },
            setColumns: ({ cols }) => ({ commands }) => {
                return commands.updateAttributes(this.name, { cols });
            },
        };
    },
});

export const Column = Node.create({
    name: 'column',
    group: 'block',
    defining: true,
    content: 'columnContent',
    isolating: true,

    parseHTML() {
        return [{ tag: 'div[data-type="column"]' }];
    },

    renderHTML({ HTMLAttributes }) {
        return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'column' }), 0];
    },
});

export const columnContent = Node.create({
    name: 'columnContent',
    group: 'block',
    content: 'block+',
    defining: true,
    isolating: true,
    
    parseHTML() {
        return [{ tag: 'div[data-type="column-content"]' }];
    },

    renderHTML({ HTMLAttributes }) {
        return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'column-content' }), 0];
    },
});
