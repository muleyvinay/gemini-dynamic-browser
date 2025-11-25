# Gemini Dynamic Browser 🚀

A revolutionary browser interface where **Gemini AI decides how to present content** instead of displaying static web pages.

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Concept

Traditional browsers show you what websites give you. **Gemini Dynamic Browser** transforms raw content into intelligent, structured layouts optimized for comprehension.

### What makes it different?

- 📝 **Paste any content** (articles, notes, code, transcripts)
- 🤖 **Gemini analyzes** and decides the best way to present it
- 🎨 **Dynamic UI** renders summaries, bullet points, two-column comparisons, and more
- ⚡ **Zero configuration** - just paste and go

## ✨ Features

- ✅ **Real Gemini API Integration** - Powered by Google's Gemini 1.5 Flash
- ✅ **API Key Validation** - Test your key before using
- ✅ **Smart Layout Engine** - Automatically structures content
- ✅ **Beautiful Dark UI** - Premium glassmorphic design
- ✅ **Local Storage** - Your API key is saved securely in your browser
- 🔄 **Coming Soon**: Multiple view modes (Study, Executive Summary, Slides)
- 🔄 **Coming Soon**: History & tabs
- 🔄 **Coming Soon**: Web scraping (paste URLs instead of text)

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- A free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/gemini-dynamic-browser.git
cd gemini-dynamic-browser

# Install dependencies
npm install

# Start the app
npm start
```

### First Run

1. The app will open in full-screen mode
2. Click **"Configure API Key"** in the sidebar
3. Paste your Gemini API key
4. Click **"🔍 Validate Key"** to test it
5. Paste any text content in the textarea
6. Click **"Generate dynamic view"**
7. Watch Gemini transform your content! ✨

## 🎯 Use Cases

- **Research**: Paste academic papers and get structured summaries
- **Learning**: Transform lecture notes into study guides
- **Coding**: Paste documentation and get key points highlighted
- **Meetings**: Convert meeting transcripts into action items
- **Reading**: Turn long articles into digestible formats

## 🛠️ Technology Stack

- **Electron** - Desktop app framework
- **React** - UI library (via CDN for rapid prototyping)
- **Google Gemini API** - AI layout engine
- **Vanilla CSS** - Custom styling with gradients and animations

## 📁 Project Structure

```
gemini-dynamic-browser/
├── main.js              # Electron main process
├── src/
│   ├── index.html       # React app + UI
│   └── gemini.js        # Gemini API integration
├── package.json
└── README.md
```

## 🔑 API Key

This app requires a **free** Gemini API key:

1. Visit [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy and paste into the app

**Free tier limits:**
- 15 requests/minute
- 1M tokens/day
- 1,500 requests/day

**Your API key is stored locally** in `localStorage` and never leaves your machine.

## 🎨 Screenshots

### Idle State
The browser waits for you to paste content.

### Dynamic Layout
Gemini structures your content into summaries, bullet points, and multi-column views.

## 🤝 Contributing

Contributions are welcome! Here are some ideas:

- [ ] Add more layout types (cards, timelines, mind maps)
- [ ] Implement URL scraping
- [ ] Add export to PDF/Markdown
- [ ] Create preset "modes" (Study, Executive, Creative)
- [ ] Add history and bookmarks
- [ ] Multi-tab support

## 📝 License

MIT License - feel free to use this project however you like!

## 🙏 Acknowledgments

- Built with [Google Gemini API](https://ai.google.dev/)
- Inspired by the idea that AI should reshape how we consume information

## 📧 Contact

Questions? Open an issue or reach out!

---

**Made with ❤️ and AI**
