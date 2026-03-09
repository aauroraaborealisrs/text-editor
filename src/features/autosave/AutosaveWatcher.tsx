import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { markSaved } from '../../store/documentsSlice';
import { saveActiveDocumentId, saveDocuments } from '../../utils/storage';
import type { RootState } from '../../store';

const AUTOSAVE_DELAY = 800;

export function AutosaveWatcher(): null {
  const dispatch = useDispatch();
  const documents = useSelector((state: RootState) => state.documents.documents);
  const activeDocumentId = useSelector(
    (state: RootState) => state.documents.activeDocumentId,
  );
  const saveStatus = useSelector((state: RootState) => state.documents.saveStatus);

  useEffect(() => {
    saveActiveDocumentId(activeDocumentId);
  }, [activeDocumentId]);

  useEffect(() => {
    if (saveStatus !== 'saving') return;

    const timeoutId = window.setTimeout(() => {
      saveDocuments(documents);
      dispatch(markSaved());
    }, AUTOSAVE_DELAY);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [dispatch, documents, saveStatus]);

  return null;
}