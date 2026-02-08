'use client';

import React, {useEffect, useState} from "react";
import StarterKit from "@tiptap/starter-kit";
import {EditorContent, useEditor} from "@tiptap/react";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import MenuBar from "@/components/rich_text_editor/menuBar";
import Youtube from "@tiptap/extension-youtube";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import {CharacterCount} from "@tiptap/extensions/character-count";
import {TextStyle} from "@tiptap/extension-text-style/text-style";
import BackgroundColor from "@tiptap/extension-text-style/background-color";
import Color from "@tiptap/extension-text-style/color";
import Typography from "@tiptap/extension-typography";
import Image from "@tiptap/extension-image";
import FontFamily from "@tiptap/extension-text-style/font-family";
import FontSize from "@tiptap/extension-text-style/font-size";
import LineHeight from "@tiptap/extension-text-style/line-height";

interface Props {
	content: string;
	onChange: (content: string) => void;
}

const RichTextEditor = ({content, onChange}: Props) => {
	const [charCount, setCharCount] = useState(0);
	const [wordCount, setWordCount] = useState(0);
	
	const editor = useEditor({
		extensions: [
			StarterKit.configure({
				heading: {
					levels: [1, 2, 3, 4, 5, 6]
				},
				bulletList: {HTMLAttributes: {class: "list-disc ml-3"}},
				orderedList: {HTMLAttributes: {class: "list-decimal ml-3"}},
				blockquote: {HTMLAttributes: {class: "border-l-3 border-black pl-3"}},
				horizontalRule: {HTMLAttributes: {class: "border-t-1 border-black my-2"}},
				code: {
					HTMLAttributes: {
						class: "px-1 py-0.5 rounded bg-gray-300 font-mono text-red-500"
					}
				},
				link: {
					autolink: true,
					linkOnPaste: true,
					enableClickSelection: true,
					openOnClick: true,
					HTMLAttributes: {
						class: "text-blue-400 underline cursor-pointer",
						target: "_blank",
						rel: "noopener noreferrer"
					}
				},
				underline: {HTMLAttributes: {class: "underline"}}
			}),
			TextAlign.configure({
				types: ["heading", "paragraph"],
				alignments: ["left", "center", "right", "justify"]
			}),
			Highlight.configure({HTMLAttributes: {class: "bg-yellow-300 rounded px-1 py-0.5"}}),
			Youtube.configure({inline: false}),
			Subscript.configure({HTMLAttributes: {class: "text-xs align-sub"}}),
			Superscript.configure({
				HTMLAttributes: {class: "text-xs align-[0.1rem]"}
			}),
			CharacterCount.configure({
				textCounter: (text) => [...new Intl.Segmenter().segment(text)].length,
				wordCounter: (text) =>
					text.split(/\s+/).filter((word) => word !== "").length
			}),
			TextStyle,
			BackgroundColor,
			Color,
			Typography,
			Image.configure({
				inline: true,
				allowBase64: true,
				HTMLAttributes: {
					class: 'mx-auto'
				}
			}),
			FontFamily.configure({
				types: ['textStyle']
			}),
			FontSize.configure({
				types: ['textStyle']
			}),
			LineHeight.configure({
				types: ['textStyle']
			})
		],
		content: content,
		immediatelyRender: false,
		editorProps: {
			attributes: {
				class:
					"min-h-[250px] border rounded-md bg-slate-50 py-2 px-3 text-black"
			}
		},
		onUpdate: ({editor}) => {
			onChange(editor.getHTML());
			const text = editor.getText();
			setCharCount([...new Intl.Segmenter().segment(text)].length);
			setWordCount(
				text.split(/\s+/).filter((word) => word !== "").length
			);
		}
	});
	
	useEffect(() => {
		if (editor && content !== editor.getHTML()) {
			editor.commands.setContent(content || "");
		}
	}, [content, editor]);
	
	useEffect(() => {
		if (!editor) return;
		const text = editor.getText();
		setCharCount([...new Intl.Segmenter().segment(text)].length);
		setWordCount(text.split(/\s+/).filter((word) => word !== "").length);
		
		return () => {
			editor.destroy();
		};
	}, [editor]);
	
	if (!editor) return null;
	
	return (
		<>
			<MenuBar editor={editor}/>
			<EditorContent editor={editor}/>
			<div className="flex justify-between mt-2">
				<div className="text-sm text-gray-300">
					<span>Characters: {charCount}</span>
					<span className="mx-2">|</span>
					<span>Words: {wordCount}</span>
				</div>
			</div>
		</>
	);
};

export default RichTextEditor;
