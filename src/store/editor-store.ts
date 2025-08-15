// src/store/editor-store.ts
import { create } from 'zustand';
import type { CSSProperties } from 'react';

type StyleMap = { [elementId: string]: CSSProperties };
type ContentMap = { [elementId: string]: string };

interface EditorState {
    selectedElementId: string | null;
    styles: StyleMap;
    content: ContentMap;
    setSelectedElementId: (id: string | null) => void;
    setStyle: (id: string, style: CSSProperties) => void;
    getElementStyles: (id: string) => CSSProperties;
    setContent: (id: string, text: string) => void;
    getElementContent: (id: string) => string | undefined;
}

export const useEditorStore = create<EditorState>((set, get) => ({
    selectedElementId: null,
    styles: {},
    content: {},
    setSelectedElementId: (id) => set({ selectedElementId: id }),
    setStyle: (id, newStyle) => {
        set((state) => ({
            styles: {
                ...state.styles,
                [id]: { ...state.styles[id], ...newStyle },
            },
        }));
    },
    getElementStyles: (id) => get().styles[id] || {},
    setContent: (id, text) => {
        set((state) => ({
            content: {
                ...state.content,
                [id]: text,
            },
            isDirty: true, // Set dirty on content change
        }));
    },
    getElementContent: (id) => get().content[id],
}));