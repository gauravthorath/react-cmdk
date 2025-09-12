# ⚡ react-tw-headless

Accessible, headless **command palette** + **keyboard shortcuts** for React apps.  
Tailwind-first examples included.

## ✨ Features
- `cmd+k` style command palette
- Keyboard navigation + ARIA roles
- Tailwind-first examples
- Works with React 17+

---

## 🚀 Install

With pnpm:
```bash
pnpm add react-tw-headless
```

With npm:
```bash
npm install react-tw-headless
```

With yarn:
```bash
yarn add react-tw-headless
```

## 📖 Usage

```tsx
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
    <div>
      <button onClick={() => setOpen(true)}>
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
```

## 🎯 Features

- **Keyboard Navigation**: Arrow keys, Enter, Escape
- **Search**: Real-time filtering of commands
- **Accessibility**: ARIA roles and keyboard support
- **Customizable**: Tailwind-first styling
- **TypeScript**: Full type safety

## 🛠️ Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build library
pnpm build

# Run linting
pnpm lint

# Run tests
pnpm test
```

## 📄 License

MIT © [Gaurav Thorat](https://github.com/gauravthorat)
