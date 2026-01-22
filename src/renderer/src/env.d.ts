/// <reference types="vite/client" />

interface Window {
    api: {
        loadNotes: () => Promise<any[]>;
        saveNotes: (note: any) => Promise<any[]>;
    }
}