"use client"

import { Extension } from '@tiptap/core'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    tableStyles: {
      setTableBorder: (border: 'outer' | 'rows' | 'cols', value: boolean) => ReturnType;
    }
  }
}

export const TableStyles = Extension.create({
  name: 'tableStyles',

  addCommands() {
    return {
      setTableBorder: (border, value) => ({ commands }) => {
        const attr: { [key: string]: boolean } = {};
        attr[`border${border.charAt(0).toUpperCase() + border.slice(1)}`] = value;
        return commands.updateAttributes('table', attr);
      },
    }
  },
})
