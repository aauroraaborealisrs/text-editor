import { AutosaveWatcher } from './features/autosave/AutosaveWatcher';
import { EditorPage } from './pages/EditorPage';

function App() {
  return (
    <>
      <AutosaveWatcher />
      <EditorPage />
    </>
  );
}

export default App;