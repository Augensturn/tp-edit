import { useState, useEffect } from "react";
import type { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link2, Trash2, Check } from "lucide-react";
import TextStyles from "../Common/TextStyles";
import Heading from "../Common/Heading";
import { TextAlign } from "../Common/TextAlign";

interface Props {
	editor: Editor | null;
}

const BubbleMenuComp = (props: Props) => {
	const { editor } = props;
	const [isLinkEditorOpen, setIsLinkEditorOpen] = useState(false);
	const [url, setUrl] = useState("");

	useEffect(() => {
		if (editor?.isActive("link")) {
			setUrl(editor.getAttributes("link").href);
			setIsLinkEditorOpen(true);
		} else {
			setIsLinkEditorOpen(false);
			setUrl("");
		}
	}, [editor]);

	if (!editor || !editor.isEditable) return null;

	const setLink = () => {
		if (url) {
			editor
				.chain()
				.focus()
				.extendMarkRange("link")
				.setLink({ href: url })
				.run();
			setIsLinkEditorOpen(false);
		}
	};

	const removeLink = () => {
		editor.chain().focus().unsetLink().run();
		setIsLinkEditorOpen(false);
	};

	return (
		<BubbleMenu
			editor={editor}
			//   tippyOptions={{ duration: 100 }}
			shouldShow={({ editor: _editor, from, to }) => {
				const hasSelection = from !== to;
				return hasSelection || isLinkEditorOpen;
			}}
			className="flex items-center gap-0.5 rounded-lg border bg-background p-1 shadow-lg"
		>
			{isLinkEditorOpen ? (
				<div className="flex items-center gap-2">
					<Link2 className="h-4 w-4" />
					<Input
						type="url"
						placeholder="输入链接..."
						value={url}
						onChange={(e) => setUrl(e.target.value)}
						className="h-8 w-48"
						onKeyDown={(e) => e.key === "Enter" && setLink()}
					/>
					<Button size="icon" variant="ghost" onClick={setLink}>
						<Check className="h-4 w-4" />
					</Button>
					<Button size="icon" variant="destructive" onClick={removeLink}>
						<Trash2 className="h-4 w-4" />
					</Button>
				</div>
			) : (
				<>
					<Heading editor={editor} />
					<TextAlign editor={editor} />
					<TextStyles
						editor={editor}
						onLinkClick={() => setIsLinkEditorOpen(true)}
					/>
				</>
			)}
		</BubbleMenu>
	);
};

export default BubbleMenuComp;
