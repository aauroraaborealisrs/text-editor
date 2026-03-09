import { FileText, Plus, Trash2, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import {
  closeDocument,
  createDocument,
  deleteDocument,
  openDocument,
} from "../store/documentsSlice";
import { formatDateTime } from "../utils/time";

export function Sidebar() {
  const dispatch = useDispatch();
  const documents = useSelector(
    (state: RootState) => state.documents.documents,
  );
  const activeDocumentId = useSelector(
    (state: RootState) => state.documents.activeDocumentId,
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Mini Docs</h1>
        <button
          className="primary-btn"
          onClick={() => dispatch(createDocument())}
        >
          <Plus size={16} />
          Новый
        </button>
      </div>

      <div className="sidebar-actions">
        <button
          className="ghost-btn"
          onClick={() => dispatch(closeDocument())}
          disabled={!activeDocumentId}
        >
          <X size={16} />
          Закрыть
        </button>
      </div>

      <div className="documents-list">
        {documents.length === 0 ? (
          <div className="empty-list">Документов пока нет</div>
        ) : (
          documents.map((doc) => {
            const isActive = doc.id === activeDocumentId;

            return (
              <div
                key={doc.id}
                className={`document-card ${isActive ? "active" : ""}`}
                onClick={() => dispatch(openDocument(doc.id))}
              >
                <div className="document-card-top">
                  <div className="document-title-row">
                    <FileText size={16} />
                    <span className="document-title">{doc.title.trim() || 'Без названия'}</span>
                  </div>

                  <button
                    className="icon-btn danger"
                    onClick={(event) => {
                      event.stopPropagation();
                      dispatch(deleteDocument(doc.id));
                    }}
                    title="Удалить документ"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="document-meta">
                  Изменен: {formatDateTime(doc.updatedAt)}
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
