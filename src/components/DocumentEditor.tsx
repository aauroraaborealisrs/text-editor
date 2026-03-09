import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  updateDocumentContent,
  updateDocumentTitle,
} from "../store/documentsSlice";
import type { DocumentItem } from "../types/document";
import { EditorToolbar } from "./EditorToolbar";
import Color from '@tiptap/extension-color';
import { FontSize, TextStyle } from "@tiptap/extension-text-style";

type Props = {
  document: DocumentItem;
};

export function DocumentEditor({ document }: Props) {
  const dispatch = useDispatch();

  const editor = useEditor({
    extensions: [StarterKit, Underline, TextStyle, Color, FontSize],
    content: document.content,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "editor-content",
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      dispatch(
        updateDocumentContent({
          id: document.id,
          content: currentEditor.getHTML(),
        }),
      );
    },
  });

  useEffect(() => {
    if (!editor) return;

    const currentHtml = editor.getHTML();
    if (currentHtml !== document.content) {
      editor.commands.setContent(document.content);
    }
  }, [document.content, editor]);

  return (
    <section className="editor-panel">
      <input
        className="title-input"
        value={document.title}
        onChange={(event) =>
          dispatch(
            updateDocumentTitle({
              id: document.id,
              title: event.target.value,
            }),
          )
        }
        placeholder="Название документа"
      />
      <EditorToolbar editor={editor} />
      <EditorContent editor={editor} />
    </section>
  );
}
