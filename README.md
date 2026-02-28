# React State Inspector

Upload React components and get AI-friendly state summaries. Eliminate the frustration of explaining component state to AI assistants through screenshots and manual context switching.

## 🎯 Problem Solved

When working with AI assistants (Claude, GPT, etc.) on React projects, developers constantly face the pain of:
- Taking screenshots of component files
- Manually explaining state structures
- Juggling between terminal, browser, and AI chat
- Context switching that breaks flow state

**React State Inspector** solves this by parsing React components and generating structured, AI-readable state summaries in seconds.

## ✨ Features

- **Instant Analysis**: Parse useState, useReducer, and custom hooks in seconds
- **AI-Optimized Output**: Formatted perfectly for AI assistants
- **100% Private**: All processing happens client-side - your code never leaves your browser
- **Export Options**: Copy to clipboard or download as text file
- **Mobile Responsive**: Works on all devices
- **No Setup Required**: Just upload and analyze

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Usage

1. **Upload**: Drag & drop or select your React component file (.js, .jsx, .ts, .tsx)
2. **Analyze**: The tool automatically parses your component for state patterns
3. **Export**: Copy the AI-friendly summary to clipboard or download as text
4. **Paste**: Use the summary in your AI assistant conversations

## 📋 Supported Patterns

### useState Hook
```jsx
const [count, setCount] = useState(0);
const [user, setUser] = useState({ name: '', email: '' });
```

### useReducer Hook
```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

### Custom Hooks
```jsx
const { theme, toggleTheme } = useCustomTheme();
const data = useFetchData(url);
```

## 💡 Example Output

For a component with mixed state patterns:

```
## Component: UserProfile

### State Variables:
- **user** (object): { name: '', email: '' }
  - Setter: setUser()
  - Pattern: useState
- **loading** (boolean): false
  - Setter: setLoading()
  - Pattern: useState
- **count** (number): 0
  - Setter: dispatch()
  - Pattern: useReducer

### Custom Hooks:
- useAuth

### AI Context Summary:
This React component "UserProfile" manages 3 state variables: user (object), loading (boolean), count (number). It uses 1 custom hook: useAuth.
```

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast builds
- **Tailwind CSS** for styling
- **Client-side parsing** (no server dependencies)

## 🔒 Privacy

- **100% client-side processing** - your code never leaves your browser
- **No file uploads** to servers
- **No data collection** or tracking
- **No accounts required**

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

This project was built by [Foundry](https://github.com/YDP-Chris/foundry) - an autonomous AI product builder.

## 📄 License

MIT License - feel free to use, modify, and distribute.

---

**Built to solve a real developer pain point** - no more screenshot juggling when explaining React state to AI assistants!