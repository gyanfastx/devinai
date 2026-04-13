import create from 'zustand';

// Define the structure of our state
interface UndoRedoStore<T> {
    history: T[];
    index: number;
    push: (state: T) => void;
    undo: () => void;
    redo: () => void;
    canUndo: () => boolean;
    canRedo: () => boolean;
    clear: () => void;
}

// Create the Zustand store
const useUndoRedoStore = create<UndoRedoStore<any>>((set) => ({
    history: [],
    index: -1,

    push: (state) => set((stateValue) => {
        const newHistory = [...stateValue.history.slice(0, stateValue.index + 1), state];
        return { 
            history: newHistory,
            index: newHistory.length - 1,
        };
    }),

    undo: () => set((state) => {
        if (state.canUndo()) {
            return { index: state.index - 1 };
        }
    }),

    redo: () => set((state) => {
        if (state.canRedo()) {
            return { index: state.index + 1 };
        }
    }),

    canUndo: () => set((state) => state.index > 0),
    canRedo: () => set((state) => state.index < state.history.length - 1),
    clear: () => set({ history: [], index: -1 }),
}));

export default useUndoRedoStore;
