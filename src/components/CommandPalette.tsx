import { useEffect, useRef, useState } from "react";

export interface Command {
	id: string;
	label: string;
	shortcut?: string;
	onSelect: () => void;
}

interface CommandPaletteProps {
	commands: Command[];
	isOpen: boolean;
	onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
	commands,
	isOpen,
	onClose,
}) => {
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);

	const filtered = commands.filter((cmd) =>
		cmd.label.toLowerCase().includes(query.toLowerCase()),
	);

	// Reset state when opening
	useEffect(() => {
		if (isOpen) {
			setQuery("");
			setActiveIndex(0);
			inputRef.current?.focus();
		}
	}, [isOpen]);

	if (!isOpen) return null;

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActiveIndex((prev) => (prev + 1) % filtered.length);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
		} else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			filtered[activeIndex]?.onSelect();
			onClose();
		} else if (e.key === "Escape") {
			onClose();
		}
	};

	return (
		<div
			className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
			onKeyDown={handleKeyDown}
		>
			<dialog
				open
				aria-modal="true"
				className="bg-white rounded-xl shadow-xl w-96 p-4"
			>
				<input
					ref={inputRef}
					type="text"
					placeholder="Type a command..."
					className="w-full border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>

				<ul role="menu" className="max-h-60 overflow-y-auto">
					{filtered.map((cmd, idx) => (
						<li key={cmd.id}>
							<button
								type="button"
								className={`w-full text-left px-3 py-2 rounded cursor-pointer mb-1 transition-colors ${
									idx === activeIndex
										? "bg-blue-500 text-white"
										: "hover:bg-gray-100"
								}`}
								onClick={() => {
									cmd.onSelect();
									onClose();
								}}
							>
								{cmd.label}
								{cmd.shortcut && (
									<span className="ml-2 text-xs text-gray-500">
										{cmd.shortcut}
									</span>
								)}
							</button>
						</li>
					))}

					{filtered.length === 0 && (
						<li className="px-3 py-2 text-gray-400">No results</li>
					)}
				</ul>
			</dialog>
		</div>
	);
};
