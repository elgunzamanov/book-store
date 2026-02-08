import {useCallback} from "react";
import dynamic from "next/dynamic";
import type * as monacoType from "monaco-editor";

const Editor = dynamic(
	() => import("@monaco-editor/react"),
	{ssr: false}
);

interface MonacoEditorProps {
	initialCode: string;
	language: string;
	onChange: (value: string) => void;
}

export default function MonacoEditor({initialCode, language, onChange}: MonacoEditorProps) {
	const handleEditorChange = useCallback((value: string | undefined) => {
		onChange?.(value ?? "");
	}, [onChange]);
	
	const handleEditorWillMount = (monaco: typeof monacoType) => {
		monaco.editor.defineTheme("atom-one-dark", {
			base: "vs-dark",
			inherit: true,
			rules: [
				{token: "identifier", foreground: "#abb2bf"},
				{token: "comment", foreground: "#5c6370"},
				{token: "keyword", foreground: "#f47067"},
				{token: "string", foreground: "#98c379"},
				{token: "number", foreground: "#d19a66"},
				{token: "delimiter", foreground: "#abb2bf"},
				{token: "type", foreground: "#61afef"}
			],
			colors: {
				"editor.background": "#1E2636",
				"editor.foreground": "#abb2bf",
				"editorCursor.foreground": "#528bff",
				"editor.lineHighlightBackground": "#2e3344",
				"editorLineNumber.foreground": "#636d83",
				"editor.selectionBackground": "#3e4451",
				"editor.inactiveSelectionBackground": "#3a3f4b"
			}
		});
	};
	
	const editorOptions: monacoType.editor.IStandaloneEditorConstructionOptions = {
		fontSize: 14,
		minimap: {enabled: false},
		automaticLayout: true,
		scrollBeyondLastLine: false,
		tabSize: 3,
		insertSpaces: true,
		detectIndentation: false,
		readOnly: false,
		domReadOnly: false,
		selectOnLineNumbers: true,
		cursorStyle: "line",
		wrappingIndent: "indent",
		scrollbar: {
			vertical: "auto",
			horizontal: "auto",
			verticalScrollbarSize: 8,
			horizontalScrollbarSize: 8
		},
		contextmenu: true,
		padding: {
			top: 16,
			bottom: 16
		},
		matchBrackets: "never",
		stickyScroll: {enabled: false},
		smoothScrolling: true
	};
	
	return (
		<Editor
			height="25rem"
			language={language.toLowerCase()}
			value={initialCode}
			beforeMount={handleEditorWillMount}
			theme="atom-one-dark"
			onChange={handleEditorChange}
			options={editorOptions}
		/>
	);
}
