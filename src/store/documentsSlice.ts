// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// import type { DocumentItem, SaveStatus } from "../types/document";
// import { loadActiveDocumentId, loadDocuments } from "../utils/storage";

// export type DocumentsState = {
//   documents: DocumentItem[];
//   activeDocumentId: string | null;
//   saveStatus: SaveStatus;
// };

// function createEmptyDocument(): DocumentItem {
//   const now = new Date().toISOString();

//   return {
//     id: crypto.randomUUID(),
//     title: "Новый документ",
//     content: "<p></p>",
//     createdAt: now,
//     updatedAt: now,
//   };
// }

// const initialDocuments = loadDocuments();
// const savedActiveId = loadActiveDocumentId();
// const hasSavedActive = initialDocuments.some((doc) => doc.id === savedActiveId);

// const initialState: DocumentsState = {
//   documents: initialDocuments,
//   activeDocumentId: hasSavedActive
//     ? savedActiveId
//     : (initialDocuments[0]?.id ?? null),
//   saveStatus: "saved",
// };
// const documentsSlice = createSlice({
//   name: "documents",
//   initialState,
//   reducers: {
//     createDocument(state) {
//       const newDocument = createEmptyDocument();
//       state.documents.unshift(newDocument);
//       state.activeDocumentId = newDocument.id;
//       state.saveStatus = "saving";
//     },
//     openDocument(state, action: PayloadAction<string>) {
//       state.activeDocumentId = action.payload;
//     },
//     closeDocument(state) {
//       state.activeDocumentId = null;
//     },
//     deleteDocument(state, action: PayloadAction<string>) {
//       const id = action.payload;
//       state.documents = state.documents.filter((doc) => doc.id !== id);

//       if (state.activeDocumentId === id) {
//         state.activeDocumentId = state.documents[0]?.id ?? null;
//       }

//       state.saveStatus = "saving";
//     },
//     updateDocumentTitle(
//       state,
//       action: PayloadAction<{ id: string; title: string }>,
//     ) {
//       const document = state.documents.find(
//         (doc) => doc.id === action.payload.id,
//       );
//       if (!document) return;

//       document.title = action.payload.title;
//       document.updatedAt = new Date().toISOString();
//       state.saveStatus = "saving";
//     },
//     updateDocumentContent(
//       state,
//       action: PayloadAction<{ id: string; content: string }>,
//     ) {
//       const document = state.documents.find(
//         (doc) => doc.id === action.payload.id,
//       );
//       if (!document) return;

//       document.content = action.payload.content;
//       document.updatedAt = new Date().toISOString();
//       state.saveStatus = "saving";
//     },
//     markSaved(state) {
//       state.saveStatus = "saved";
//     },
//   },
// });

// export const {
//   createDocument,
//   openDocument,
//   closeDocument,
//   deleteDocument,
//   updateDocumentTitle,
//   updateDocumentContent,
//   markSaved,
// } = documentsSlice.actions;

// export const documentsReducer = documentsSlice.reducer;


import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DocumentItem, SaveStatus } from '../types/document';
import { loadActiveDocumentId, loadDocuments } from '../utils/storage';

export type DocumentsState = {
  documents: DocumentItem[];
  activeDocumentId: string | null;
  saveStatus: SaveStatus;
};

function createEmptyDocument(): DocumentItem {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: 'Новый документ',
    content: '<p></p>',
    createdAt: now,
    updatedAt: now,
  };
}

function createImportedDocument(title: string, content: string): DocumentItem {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: title.trim() || 'Импортированный документ',
    content,
    createdAt: now,
    updatedAt: now,
  };
}

const initialDocuments = loadDocuments();
const savedActiveId = loadActiveDocumentId();
const hasSavedActive = initialDocuments.some((doc) => doc.id === savedActiveId);

const initialState: DocumentsState = {
  documents: initialDocuments,
  activeDocumentId: hasSavedActive ? savedActiveId : initialDocuments[0]?.id ?? null,
  saveStatus: 'saved',
};

const documentsSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    createDocument(state) {
      const newDocument = createEmptyDocument();
      state.documents.unshift(newDocument);
      state.activeDocumentId = newDocument.id;
      state.saveStatus = 'saving';
    },
    importDocument(
      state,
      action: PayloadAction<{ title: string; content: string }>,
    ) {
      const importedDocument = createImportedDocument(
        action.payload.title,
        action.payload.content,
      );

      state.documents.unshift(importedDocument);
      state.activeDocumentId = importedDocument.id;
      state.saveStatus = 'saving';
    },
    openDocument(state, action: PayloadAction<string>) {
      state.activeDocumentId = action.payload;
    },
    closeDocument(state) {
      state.activeDocumentId = null;
    },
    deleteDocument(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.documents = state.documents.filter((doc) => doc.id !== id);

      if (state.activeDocumentId === id) {
        state.activeDocumentId = state.documents[0]?.id ?? null;
      }

      state.saveStatus = 'saving';
    },
    updateDocumentTitle(
      state,
      action: PayloadAction<{ id: string; title: string }>,
    ) {
      const document = state.documents.find((doc) => doc.id === action.payload.id);
      if (!document) return;

      document.title = action.payload.title;
      document.updatedAt = new Date().toISOString();
      state.saveStatus = 'saving';
    },
    updateDocumentContent(
      state,
      action: PayloadAction<{ id: string; content: string }>,
    ) {
      const document = state.documents.find((doc) => doc.id === action.payload.id);
      if (!document) return;

      document.content = action.payload.content;
      document.updatedAt = new Date().toISOString();
      state.saveStatus = 'saving';
    },
    markSaved(state) {
      state.saveStatus = 'saved';
    },
  },
});

export const {
  createDocument,
  importDocument,
  openDocument,
  closeDocument,
  deleteDocument,
  updateDocumentTitle,
  updateDocumentContent,
  markSaved,
} = documentsSlice.actions;

export const documentsReducer = documentsSlice.reducer;