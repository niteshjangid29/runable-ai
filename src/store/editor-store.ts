// src/store/editor-store.ts
import { create } from 'zustand';
import type { CSSProperties } from 'react';

type StyleMap = { [elementId: string]: CSSProperties };
type ContentMap = { [elementId: string]: string };

interface EditorState {
    selectedElementId: string | null;
    styles: StyleMap;
    content: ContentMap;
    isDirty: boolean; // Add isDirty state
    setSelectedElementId: (id: string | null) => void;
    setStyle: (id: string, style: CSSProperties) => void;
    getElementStyles: (id: string) => CSSProperties;
    setContent: (id: string, text: string) => void;
    getElementContent: (id: string) => string | undefined;
    setDirty: (isDirty: boolean) => void; // Add action to control dirty state
}

export const useEditorStore = create<EditorState>((set, get) => ({
    selectedElementId: null,
    styles: {},
    content: {},
    isDirty: false, // Initialize as not dirty
    setSelectedElementId: (id) => set({ selectedElementId: id }),
    setStyle: (id, newStyle) => {
        set((state) => ({
            styles: {
                ...state.styles,
                [id]: { ...state.styles[id], ...newStyle },
            },
            isDirty: true, // Set dirty on style change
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
    setDirty: (isDirty) => set({ isDirty }), // Action to manually set dirty state
}));