import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export function SaveStatus() {
  const status = useSelector((state: RootState) => state.documents.saveStatus);

  return (
    <div className={`save-status ${status === 'saving' ? 'saving' : 'saved'}`}>
      {status === 'saving' ? 'Сохраняется...' : 'Сохранено'}
    </div>
  );
}