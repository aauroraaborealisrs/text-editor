import type { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  RotateCcw,
  RotateCw,
  Underline as UnderlineIcon,
} from "lucide-react";

type Props = {
  editor: Editor | null;
};

export function EditorToolbar({ editor }: Props) {
  if (!editor) return null;

  return (
    <div className="toolbar">
      <button
        className={`toolbar-btn ${editor.isActive("bold") ? "active" : ""}`}
        onClick={() => editor.chain().focus().toggleBold().run()}
        type="button"
      >
        <Bold size={16} />
      </button>

      <button
        className={`toolbar-btn ${editor.isActive("italic") ? "active" : ""}`}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        type="button"
      >
        <Italic size={16} />
      </button>

      <button
        className={`toolbar-btn ${editor.isActive("underline") ? "active" : ""}`}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        type="button"
      >
        <UnderlineIcon size={16} />
      </button>

      <input
        type="color"
        className="color-input"
        value={editor.getAttributes("textStyle").color || "#000000"}
        onChange={(event) =>
          editor.chain().focus().setColor(event.target.value).run()
        }
        title="Цвет текста"
      />

      <select
        className="toolbar-select"
        value={editor.getAttributes("textStyle").fontSize || "16px"}
        onChange={(event) =>
          editor.chain().focus().setFontSize(event.target.value).run()
        }
      >
        <option value="12px">12</option>
        <option value="14px">14</option>
        <option value="16px">16</option>
        <option value="18px">18</option>
        <option value="20px">20</option>
        <option value="24px">24</option>
        <option value="28px">28</option>
        <option value="32px">32</option>
      </select>

      <button
        className="toolbar-btn"
        onClick={() => editor.chain().focus().unsetFontSize().run()}
        type="button"
        title="Сбросить размер"
      >
        A
      </button>

      <div className="toolbar-divider" />

      <button
        className="toolbar-btn"
        onClick={() => editor.chain().focus().undo().run()}
        type="button"
      >
        <RotateCcw size={16} />
      </button>

      <button
        className="toolbar-btn"
        onClick={() => editor.chain().focus().redo().run()}
        type="button"
      >
        <RotateCw size={16} />
      </button>
    </div>
  );
}
