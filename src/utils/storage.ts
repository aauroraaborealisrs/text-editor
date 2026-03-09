import type { DocumentItem } from '../types/document';

const DOCUMENTS_KEY = 'mini-docs:documents';
const ACTIVE_DOCUMENT_ID_KEY = 'mini-docs:active-document-id';

export function loadDocuments(): DocumentItem[] {
  try {
    const raw = localStorage.getItem(DOCUMENTS_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as DocumentItem[];
    if (!Array.isArray(parsed)) return [];

    return parsed;
  } catch {
    return [];
  }
}

export function saveDocuments(documents: DocumentItem[]): void {
  localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(documents));
}

export function loadActiveDocumentId(): string | null {
  return localStorage.getItem(ACTIVE_DOCUMENT_ID_KEY);
}

export function saveActiveDocumentId(id: string | null): void {
  if (!id) {
    localStorage.removeItem(ACTIVE_DOCUMENT_ID_KEY);
    return;
  }

  localStorage.setItem(ACTIVE_DOCUMENT_ID_KEY, id);
}