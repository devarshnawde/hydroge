"use client";

import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import { useRef, useState } from "react";
import { Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Loader2, Minus, Quote, Redo2, Strikethrough, Undo2, Unlink } from "lucide-react";
import { cx } from "@/components/ui";
import { uploadBlogImage } from "./upload";

export function RichTextEditor({ value, onChange, invalid }: { value: string; onChange: (html: string) => void; invalid?: boolean }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] } }),
      Link.configure({ openOnClick: false, autolink: true, protocols: ["mailto", "tel"], HTMLAttributes: { rel: "noopener noreferrer nofollow" } }),
      Image.configure({ inline: false }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: "prose-sh min-h-[22rem] max-w-none px-4 py-4 outline-none sm:px-6",
        "aria-label": "Article content",
        role: "textbox",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  return (
    <div className={cx("overflow-hidden rounded-lg border bg-white", invalid ? "border-alert-600" : "border-gel-300")} translate="no">
      {editor ? <Toolbar editor={editor} /> : <div className="h-12 border-b border-gel-200 bg-gel-50" />}
      <EditorContent editor={editor} />
    </div>
  );
}

function Btn({ label, onClick, active, disabled, children }: { label: string; onClick: () => void; active?: boolean; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cx("flex size-9 items-center justify-center rounded-md disabled:opacity-40", active ? "bg-drip-600 text-white" : "text-basalt-700 hover:bg-gel-200")}
    >
      {children}
    </button>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const [panel, setPanel] = useState<null | "link" | "image">(null);
  const [href, setHref] = useState("");
  const [alt, setAlt] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const c = () => editor.chain().focus();

  const applyLink = () => {
    const url = href.trim();
    if (!url) {
      c().extendMarkRange("link").unsetLink().run();
    } else if (!/^(https?:\/\/|mailto:|tel:|\/)/i.test(url)) {
      setMsg("Links must start with https://, mailto:, tel: or /");
      return;
    } else {
      c().extendMarkRange("link").setLink({ href: url }).run();
    }
    setPanel(null);
    setMsg("");
  };

  const insertImage = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) return setMsg("Choose an image file.");
    if (!alt.trim()) return setMsg("Describe the image first (alt text).");
    setBusy(true);
    setMsg("");
    const res = await uploadBlogImage(file);
    setBusy(false);
    if ("error" in res) return setMsg(res.error);
    c().setImage({ src: res.url, alt: alt.trim() }).run();
    setAlt("");
    if (fileRef.current) fileRef.current.value = "";
    setPanel(null);
  };

  return (
    <div className="border-b border-gel-200 bg-gel-50">
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-0.5 px-2 py-1.5">
        <Btn label="Bold" active={editor.isActive("bold")} onClick={() => c().toggleBold().run()}><Bold className="size-4" /></Btn>
        <Btn label="Italic" active={editor.isActive("italic")} onClick={() => c().toggleItalic().run()}><Italic className="size-4" /></Btn>
        <Btn label="Strikethrough" active={editor.isActive("strike")} onClick={() => c().toggleStrike().run()}><Strikethrough className="size-4" /></Btn>
        <span className="mx-1 h-6 w-px bg-gel-300" aria-hidden />
        <Btn label="Heading" active={editor.isActive("heading", { level: 2 })} onClick={() => c().toggleHeading({ level: 2 }).run()}><Heading2 className="size-4" /></Btn>
        <Btn label="Subheading" active={editor.isActive("heading", { level: 3 })} onClick={() => c().toggleHeading({ level: 3 }).run()}><Heading3 className="size-4" /></Btn>
        <Btn label="Bulleted list" active={editor.isActive("bulletList")} onClick={() => c().toggleBulletList().run()}><List className="size-4" /></Btn>
        <Btn label="Numbered list" active={editor.isActive("orderedList")} onClick={() => c().toggleOrderedList().run()}><ListOrdered className="size-4" /></Btn>
        <Btn label="Quote" active={editor.isActive("blockquote")} onClick={() => c().toggleBlockquote().run()}><Quote className="size-4" /></Btn>
        <Btn label="Divider" onClick={() => c().setHorizontalRule().run()}><Minus className="size-4" /></Btn>
        <span className="mx-1 h-6 w-px bg-gel-300" aria-hidden />
        <Btn label="Add link" active={editor.isActive("link") || panel === "link"} onClick={() => { setHref(editor.getAttributes("link").href ?? ""); setPanel(panel === "link" ? null : "link"); setMsg(""); }}><Link2 className="size-4" /></Btn>
        <Btn label="Remove link" disabled={!editor.isActive("link")} onClick={() => c().extendMarkRange("link").unsetLink().run()}><Unlink className="size-4" /></Btn>
        <Btn label="Insert image" active={panel === "image"} onClick={() => { setPanel(panel === "image" ? null : "image"); setMsg(""); }}><ImagePlus className="size-4" /></Btn>
        <span className="mx-1 h-6 w-px bg-gel-300" aria-hidden />
        <Btn label="Undo" disabled={!editor.can().undo()} onClick={() => c().undo().run()}><Undo2 className="size-4" /></Btn>
        <Btn label="Redo" disabled={!editor.can().redo()} onClick={() => c().redo().run()}><Redo2 className="size-4" /></Btn>
      </div>
      {panel === "link" && (
        <div className="flex flex-wrap items-center gap-2 border-t border-gel-200 px-3 py-2">
          <label htmlFor="rte-link" className="text-sm font-semibold">Link address</label>
          <input id="rte-link" className="field h-10! min-h-0! flex-1" placeholder="https://… (leave empty to remove)" value={href} onChange={(e) => setHref(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyLink())} />
          <button type="button" className="rounded-md bg-drip-600 px-3 py-2 text-sm font-semibold text-white" onClick={applyLink}>Apply link</button>
        </div>
      )}
      {panel === "image" && (
        <div className="grid gap-2 border-t border-gel-200 px-3 py-2 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div>
            <label htmlFor="rte-img" className="text-sm font-semibold">Image (JPEG, PNG, WebP or GIF, up to 5 MB)</label>
            <input id="rte-img" ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="mt-1 block w-full text-sm" />
          </div>
          <div>
            <label htmlFor="rte-alt" className="text-sm font-semibold">Image description (alt text)</label>
            <input id="rte-alt" className="field mt-1 h-10! min-h-0!" value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="e.g. Hydrogel granules swelling in water" />
          </div>
          <button type="button" disabled={busy} className="inline-flex h-10 items-center gap-2 rounded-md bg-drip-600 px-3 text-sm font-semibold text-white disabled:opacity-60" onClick={insertImage}>
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden />} {busy ? "Uploading…" : "Upload & insert"}
          </button>
        </div>
      )}
      {msg && <p role="alert" className="border-t border-gel-200 px-3 py-2 text-sm text-alert-600">{msg}</p>}
    </div>
  );
}
