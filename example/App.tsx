import React, { useState } from "react";
import { CommandPalette } from "react-tw-headless";

export default function App() {
	const [open, setOpen] = useState(false);
	const commands = [
		{ id: "1", label: "Go to Dashboard", onSelect: () => alert("Dashboard!") },
		{ id: "2", label: "Open Settings", onSelect: () => alert("Settings!") },
		{ id: "3", label: "Logout", onSelect: () => alert("Logged out!") },
	];

	return (
		<div className="h-screen flex items-center justify-center bg-gray-50">
			<button
				type="button"
				className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
				onClick={() => setOpen(true)}
			>
				Open Command Palette
			</button>
			<CommandPalette
				commands={commands}
				isOpen={open}
				onClose={() => setOpen(false)}
			/>
		</div>
	);
}
