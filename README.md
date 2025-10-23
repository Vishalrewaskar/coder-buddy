# 🛠️ Coder Buddy

> An AI-powered coding assistant that transforms natural language requests into complete, working projects using a multi-agent architecture.

[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![LangGraph](https://img.shields.io/badge/LangGraph-Latest-green.svg)](https://github.com/langchain-ai/langgraph)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## 🎯 Overview

Coder Buddy is an intelligent coding assistant built with **LangGraph** that simulates a complete development team workflow. It takes high-level natural language descriptions and autonomously generates fully functional projects with proper file structure, implementation, and integration.

### Key Features

- **🧠 Multi-Agent Architecture**: Three specialized agents working in concert
- **📋 Intelligent Planning**: Converts requirements into structured engineering plans
- **🏗️ Smart Task Decomposition**: Breaks down projects into implementable tasks
- **⚡ Autonomous Code Generation**: Writes complete, integrated code files
- **🔄 Iterative Implementation**: Handles complex multi-file projects with dependencies
- **🛡️ Safe Execution**: Sandboxed project environment with path validation

## 🏛️ Architecture

Coder Buddy implements a **sequential multi-agent workflow** using LangGraph's state management:

```
┌─────────┐      ┌──────────┐      ┌───────────┐      ┌─────────┐
│  Start  │ ───> │ Planner  │ ───> │ Architect │ ───> │  Coder  │
└─────────┘      └──────────┘      └───────────┘      └─────────┘
                      │                   │                  │
                      │                   │                  ├─> (Loop)
                      │                   │                  │
                      └──> Plan           └──> Task Plan     └──> Files
```

### Agent Roles

1. **Planner Agent**
   - Analyzes user requirements
   - Generates comprehensive project specifications
   - Defines tech stack, features, and file structure
   - Outputs: Structured `Plan` with files and purposes

2. **Architect Agent**
   - Decomposes plan into concrete engineering tasks
   - Establishes implementation order based on dependencies
   - Provides detailed context for each task
   - Outputs: `TaskPlan` with ordered implementation steps

3. **Coder Agent**
   - Implements each task using ReAct pattern
   - Utilizes file I/O tools (read, write, list)
   - Maintains consistency across files
   - Iterates until all tasks complete

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+**
- **UV Package Manager** ([installation guide](https://docs.astral.sh/uv/))
- **Groq API Key** ([get yours here](https://console.groq.com/keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd coder-buddy
   ```

2. **Install dependencies**
   ```bash
   uv pip install -r requirements.txt
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Add your GROQ_API_KEY to .env
   ```

### Quick Start

**Interactive Mode:**
```bash
python main.py
```

**With Custom Recursion Limit:**
```bash
python main.py --recursion-limit 150
```

**Example:**
```bash
Enter your project prompt: Build a colorful modern todo app in HTML, CSS, and JS
```

The agent will generate a complete project in the `generated_project/` directory.

## 📁 Project Structure

```
coder-buddy/
├── agent/
│   ├── __init__.py
│   ├── graph.py          # LangGraph workflow definition
│   ├── prompts.py        # Agent system prompts
│   ├── states.py         # Pydantic state models
│   └── tools.py          # File I/O and utility tools
├── generated_project/    # Output directory (auto-created)
├── main.py               # CLI entry point
├── requirements.txt
└── README.md
```

## 🔧 Technical Details

### State Management

The system uses **Pydantic models** for type-safe state management:

- `Plan`: High-level project specification
- `File`: Individual file metadata
- `TaskPlan`: Ordered implementation steps
- `ImplementationTask`: Single file modification task
- `CoderState`: Coder agent's execution context

### Tool System

The Coder Agent has access to:

- `write_file(path, content)`: Create or overwrite files
- `read_file(path)`: Read existing file content
- `list_files(directory)`: List project files
- `get_current_directory()`: Get working directory

All file operations are **sandboxed** to the `generated_project/` directory for security.

### LLM Integration

- **Model**: OpenAI GPT-OSS-20B via Groq
- **Structured Output**: Enforced with Pydantic schemas
- **ReAct Pattern**: Tool-using capability for the Coder Agent

## 💡 Use Cases

- **Rapid Prototyping**: Generate MVPs from descriptions
- **Learning Tool**: Study well-structured code examples
- **Boilerplate Generation**: Create project scaffolding
- **Code Education**: Understand multi-file project architecture
- **Automation**: Standardize repetitive coding tasks

## 🎯 Example Outputs

**Input:**
> "Create a simple calculator web application."
> "Create a to-do list application using html, css, and javascript."
> "Create a simple blog API in FastAPI with a SQLite database."


**Generated Structure:**
```
generated_project/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## 🛣️ Roadmap

- [ ] Add test generation capabilities
- [ ] Support for additional LLM providers
- [ ] Web UI for monitoring agent execution
- [ ] Git integration for version control
- [ ] Code review agent for quality assurance
- [ ] Support for database schemas and migrations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [LangGraph](https://github.com/langchain-ai/langgraph) by LangChain
- Powered by [Groq](https://groq.com/) for fast LLM inference
- Inspired by autonomous agent research and multi-agent systems

---

⭐ If you find this project useful, please consider giving it a star!
