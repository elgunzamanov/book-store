import React from 'react';
import {
	Undo, Redo,
	AlignCenter, AlignJustify, AlignLeft, AlignRight,
	Bold, Code,
	Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
	Highlighter,
	Italic, List, ListOrdered, Quote, SeparatorHorizontal,
	Strikethrough, Subscript, Superscript, Text, Underline
} from "lucide-react";
import {FaArrowsAltV} from 'react-icons/fa';
import {Toggle} from "@/components/ui/toggle";
import {Editor} from "@tiptap/react";

interface MenuBarProps {
	editor: Editor | null;
}

const MenuBar = ({editor}: MenuBarProps) => {
	if (!editor) return null;
	
	const Options = [
		{
			icon: <Undo className="size-4"/>,
			onClick: () => editor.chain().focus().undo().run(),
			pressed: editor.isActive('undo')
		},
		{
			icon: <Redo className="size-4"/>,
			onClick: () => editor.chain().focus().redo().run(),
			pressed: editor.isActive('redo')
		},
		{
			icon: <Text className="size-4"/>,
			onClick: () => editor.chain().focus().setParagraph().run(),
			pressed: editor.isActive('paragraph')
		},
		{
			icon: <Heading1 className="size-4"/>,
			onClick: () => editor.chain().focus().toggleHeading({level: 1}).run(),
			pressed: editor.isActive('heading', {level: 1})
		},
		{
			icon: <Heading2 className="size-4"/>,
			onClick: () => editor.chain().focus().toggleHeading({level: 2}).run(),
			pressed: editor.isActive('heading', {level: 2})
		},
		{
			icon: <Heading3 className="size-4"/>,
			onClick: () => editor.chain().focus().toggleHeading({level: 3}).run(),
			pressed: editor.isActive('heading', {level: 3})
		},
		{
			icon: <Heading4 className="size-4"/>,
			onClick: () => editor.chain().focus().toggleHeading({level: 4}).run(),
			pressed: editor.isActive('heading', {level: 4})
		},
		{
			icon: <Heading5 className="size-4"/>,
			onClick: () => editor.chain().focus().toggleHeading({level: 5}).run(),
			pressed: editor.isActive('heading', {level: 5})
		},
		{
			icon: <Heading6 className="size-4"/>,
			onClick: () => editor.chain().focus().toggleHeading({level: 6}).run(),
			pressed: editor.isActive('heading', {level: 6})
		},
		{
			icon: <Bold className="size-4"/>,
			onClick: () => editor.chain().focus().toggleBold().run(),
			pressed: editor.isActive('bold')
		},
		{
			icon: <Italic className="size-4"/>,
			onClick: () => editor.chain().focus().toggleItalic().run(),
			pressed: editor.isActive('italic')
		},
		{
			icon: <Strikethrough className="size-4"/>,
			onClick: () => editor.chain().focus().toggleStrike().run(),
			pressed: editor.isActive('strike')
		},
		{
			icon: <AlignLeft className="size-4"/>,
			onClick: () => editor.chain().focus().toggleTextAlign('left').run(),
			pressed: editor.isActive('alignLeft')
		},
		{
			icon: <AlignCenter className="size-4"/>,
			onClick: () => editor.chain().focus().toggleTextAlign('center').run(),
			pressed: editor.isActive('alignCenter')
		},
		{
			icon: <AlignRight className="size-4"/>,
			onClick: () => editor.chain().focus().toggleTextAlign('right').run(),
			pressed: editor.isActive('alignRight')
		},
		{
			icon: <AlignJustify className="size-4"/>,
			onClick: () => editor.chain().focus().toggleTextAlign('justify').run(),
			pressed: editor.isActive('alignJustify')
		},
		{
			icon: <List className="size-4"/>,
			onClick: () => editor.chain().focus().toggleBulletList().run(),
			pressed: editor.isActive('bulletList')
		},
		{
			icon: <ListOrdered className="size-4"/>,
			onClick: () => editor.chain().focus().toggleOrderedList().run(),
			pressed: editor.isActive('orderedList')
		},
		{
			icon: <Highlighter className="size-4"/>,
			onClick: () => editor.chain().focus().toggleHighlight().run(),
			pressed: editor.isActive('highlight')
		},
		{
			icon: <Quote className="size-4"/>,
			onClick: () => editor.chain().focus().toggleBlockquote().run(),
			pressed: editor.isActive('blockquote')
		},
		{
			icon: <FaArrowsAltV className="size-4"/>,
			onClick: () => editor.chain().focus().setHardBreak().run(),
			pressed: editor.isActive('hardBreak')
		},
		{
			icon: <SeparatorHorizontal className="size-4"/>,
			onClick: () => editor.chain().focus().setHorizontalRule().run(),
			pressed: editor.isActive('horizontalRule')
		},
		{
			icon: <Code className="size-4"/>,
			onClick: () => editor.chain().focus().toggleCode().run(),
			pressed: editor.isActive('code')
		},
		{
			icon: <Subscript className="size-4"/>,
			onClick: () => editor.chain().focus().toggleSubscript().run(),
			pressed: editor.isActive('subscript')
		},
		{
			icon: <Superscript className="size-4"/>,
			onClick: () => editor.chain().focus().toggleSuperscript().run(),
			pressed: editor.isActive('superscript')
		},
		{
			icon: <Underline className="size-4"/>,
			onClick: () => editor.chain().focus().toggleUnderline().run(),
			pressed: editor.isActive('underline')
		},
		{
			icon: (
				<select
					className="bg-transparent text-black text-sm outline-none"
					onChange={(e) =>
						editor.chain().focus().setFontFamily(e.target.value).run()
					}
					value={editor.getAttributes('textStyle').fontFamily || 'Inter'}
				>
					<option value="Inter">Inter</option>
					<option value="Arial">Arial</option>
					<option value="Helvetica">Helvetica</option>
					<option value="Times New Roman">Times New Roman</option>
					<option value="Georgia">Georgia</option>
					<option value="Verdana">Verdana</option>
					<option value="Tahoma">Tahoma</option>
					<option value="Trebuchet MS">Trebuchet MS</option>
					<option value="Courier New">Courier New</option>
					<option value="Monaco">Monaco</option>
					<option value="Comic Sans MS">Comic Sans</option>
					<option value="Roboto">Roboto</option>
					<option value="Open Sans">Open Sans</option>
					<option value="Lato">Lato</option>
					<option value="Montserrat">Montserrat</option>
					<option value="Source Sans Pro">Source Sans Pro</option>
				</select>
			),
			onClick: undefined,
			pressed: false
		},
		{
			icon: (
				<select
					className="bg-transparent text-black text-sm outline-none"
					onChange={(e) =>
						editor.chain().focus().setMark('textStyle', {lineHeight: e.target.value}).run()
					}
					value={editor.getAttributes('textStyle').lineHeight || '1.5'}
				>
					<option value="1">1</option>
					<option value="1.25">1.25</option>
					<option value="1.5">1.5</option>
					<option value="1.75">1.75</option>
					<option value="2">2</option>
					<option value="2.5">2.5</option>
					<option value="3">3</option>
				</select>
			),
			onClick: undefined,
			pressed: false
		}
	];
	
	return (
		<div className="border rounded-md p-1 mb-1 bg-slate-50 space-x-2 z-50 text-black">
			{Options.map((option, index) => (
				<Toggle
					key={index}
					pressed={option.pressed}
					onPressedChange={option.onClick}
					className="hover:bg-[#ccc] hover:text-black"
				>
					{option.icon}
				</Toggle>
			))}
		</div>
	);
};

export default MenuBar;
