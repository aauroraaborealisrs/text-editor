import { Download, FileUp } from 'lucide-react';
import type { ChangeEvent } from 'react';
import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { importDocument } from '../store/documentsSlice';
import {
  downloadFile,
  fileNameFromTitle,
  stripHtml,
  textToHtml,
} from '../utils/export';

export function ExportImportPanel() {
  const dispatch = useDispatch();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const documents = useSelector((state: RootState) => state.documents.documents);
  const activeDocumentId = useSelector(
    (state: RootState) => state.documents.activeDocumentId,
  );

  const activeDocument = documents.find((doc) => doc.id === activeDocumentId) ?? null;

  const handleDownloadTxt = () => {
    if (!activeDocument) return;

    downloadFile(
      fileNameFromTitle(activeDocument.title, 'txt'),
      stripHtml(activeDocument.content),
      'text/plain;charset=utf-8',
    );
  };

  const handleDownloadHtml = () => {
    if (!activeDocument) return;

    downloadFile(
      fileNameFromTitle(activeDocument.title, 'html'),
      activeDocument.content,
      'text/html;charset=utf-8',
    );
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') return;

      const baseTitle = file.name.replace(/\.[^.]+$/, '');

      const content = file.name.toLowerCase().endsWith('.txt')
        ? textToHtml(result)
        : result;

      dispatch(
        importDocument({
          title: baseTitle,
          content,
        }),
      );

      event.target.value = '';
    };

    reader.readAsText(file);
  };

  return (
    <div className="export-panel">
      <button
        className="ghost-btn"
        onClick={handleDownloadTxt}
        disabled={!activeDocument}
        type="button"
      >
        <Download size={16} />
        TXT
      </button>

      <button
        className="ghost-btn"
        onClick={handleDownloadHtml}
        disabled={!activeDocument}
        type="button"
      >
        <Download size={16} />
        HTML
      </button>

      <button className="ghost-btn" onClick={handleUploadClick} type="button">
        <FileUp size={16} />
        Загрузить
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.html"
        onChange={handleFileChange}
        hidden
      />
    </div>
  );
}