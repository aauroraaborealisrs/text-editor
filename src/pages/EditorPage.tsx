// import { FileText } from 'lucide-react';
// import { useSelector } from 'react-redux';
// import type { RootState } from '../store';
// import { DocumentEditor } from '../components/DocumentEditor';
// import { SaveStatus } from '../components/SaveStatus';
// import { Sidebar } from '../components/Sidebar';

// export function EditorPage() {
//   const documents = useSelector((state: RootState) => state.documents.documents);
//   const activeDocumentId = useSelector(
//     (state: RootState) => state.documents.activeDocumentId,
//   );

//   const activeDocument = documents.find((doc) => doc.id === activeDocumentId) ?? null;

//   return (
//     <main className="layout">
//       <Sidebar />

//       <div className="workspace">
//         <div className="topbar">
//           <div className="topbar-title">Редактор документов</div>
//           <SaveStatus />
//         </div>

//         {activeDocument ? (
//           <DocumentEditor document={activeDocument} />
//         ) : (
//           <div className="empty-state">
//             <FileText size={48} />
//             <h2>Документ не открыт</h2>
//             <p>Создай новый документ слева или открой существующий из списка.</p>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }


import { FileText } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { DocumentEditor } from '../components/DocumentEditor';
import { ExportImportPanel } from '../components/ExportImportPanel';
import { SaveStatus } from '../components/SaveStatus';
import { Sidebar } from '../components/Sidebar';

export function EditorPage() {
  const documents = useSelector((state: RootState) => state.documents.documents);
  const activeDocumentId = useSelector(
    (state: RootState) => state.documents.activeDocumentId,
  );

  const activeDocument = documents.find((doc) => doc.id === activeDocumentId) ?? null;

  return (
    <main className="layout">
      <Sidebar />

      <div className="workspace">
        <div className="topbar">
          <div className="topbar-title">Редактор документов</div>

          <div className="topbar-actions">
            <ExportImportPanel />
            <SaveStatus />
          </div>
        </div>

        {activeDocument ? (
          <DocumentEditor document={activeDocument} />
        ) : (
          <div className="empty-state">
            <FileText size={48} />
            <h2>Документ не открыт</h2>
            <p>Создай новый документ слева или открой существующий из списка.</p>
          </div>
        )}
      </div>
    </main>
  );
}