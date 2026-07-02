# 🧠 DocuMind

> **AI-Powered Retrieval-Augmented Generation (RAG) Knowledge Assistant** built with **Node.js**, **Express**, **MongoDB**, **Qdrant**, and **Google Gemini**.

DocuMind is an enterprise-style AI knowledge assistant that enables users to upload documents, automatically process and index them into a vector database, and ask natural language questions to receive context-aware answers grounded in the uploaded documents.

---

## ✨ Features

* 📄 Upload and process **PDF**, **DOCX**, and **TXT** documents
* ✂️ Automatic text extraction and intelligent chunking
* 🧠 Semantic embeddings using **Google Gemini Embedding API**
* 🔍 Semantic search powered by **Qdrant Vector Database**
* 🤖 AI-generated answers using **Gemini 2.5 Flash**
* 📚 Retrieval-Augmented Generation (RAG)
* ⚡ Batch embedding pipeline for efficient document indexing
* 🗄 MongoDB metadata management
* 🏗 Modular and scalable backend architecture
* 🔄 Easily extensible for authentication, multi-user support, and streaming responses

---

# 🏗 Architecture

```text
                        ┌────────────────────┐
                        │      Client        │
                        └─────────┬──────────┘
                                  │
                                  ▼
                        ┌────────────────────┐
                        │   Express Server   │
                        └─────────┬──────────┘
                                  │
             ┌────────────────────┼────────────────────┐
             │                    │                    │
             ▼                    ▼                    ▼
     Upload Controller     Chat Controller      MongoDB
             │                    │             (Metadata)
             │                    │
             ▼                    ▼
      Document Service      RAG Service
             │                    │
             ▼                    │
      Text Extraction             │
             │                    │
             ▼                    │
      Text Chunking               │
             │                    │
             ▼                    │
     Gemini Embeddings◄───────────┘
             │
             ▼
      Qdrant Vector DB
             │
             ▼
     Semantic Retrieval
             │
             ▼
      Gemini 2.5 Flash
             │
             ▼
      Context-Aware Answer
```

---

# 🛠 Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Artificial Intelligence

* Google Gemini Embedding API
* Gemini 2.5 Flash

### Vector Database

* Qdrant Cloud

### Document Processing

* pdf-parse
* mammoth

### File Upload

* Multer

### APIs

* Google Gemini API
* Qdrant REST API

---

# 📂 Project Structure

```text
DocuMind/

src/

├── config/
│   ├── db.js
│   └── qdrant.js
│
├── controllers/
│   ├── uploadController.js
│   └── chatController.js
│
├── middleware/
│   ├── upload.js
│   └── errorHandler.js
│
├── models/
│   └── Document.js
│
├── routes/
│   ├── uploadRoutes.js
│   └── chatRoutes.js
│
├── services/
│   ├── documentService.js
│   ├── embeddingService.js
│   ├── vectorService.js
│   ├── ragService.js
│   └── llmService.js
│
├── utils/
│   ├── extractText.js
│   ├── chunkText.js
│   └── batchArray.js
│
├── uploads/
│
├── app.js
└── server.js
```

---

# ⚙️ Workflow

```text
Upload Document
       │
       ▼
Extract Text
       │
       ▼
Split into Chunks
       │
       ▼
Generate Embeddings
       │
       ▼
Store Embeddings in Qdrant
       │
       ▼
Store Metadata in MongoDB
       │
───────────────────────────────────────
       │
       ▼
User asks a Question
       │
       ▼
Generate Query Embedding
       │
       ▼
Vector Similarity Search
       │
       ▼
Retrieve Relevant Chunks
       │
       ▼
Generate Answer using Gemini
       │
       ▼
Return Context-Aware Response
```

---

# 📡 API Endpoints

| Method   | Endpoint            | Description                                                    |
| -------- | ------------------- | -------------------------------------------------------------- |
| **POST** | `/api/upload`       | Upload and index documents into the knowledge base.            |
| **POST** | `/api/chat`         | Ask questions about uploaded documents using the RAG pipeline. |
| **GET**  | `/api/chat/history` | Retrieve previous chat history.                                |


# 🚀 Getting Started

## Clone the Repository

```bash
git clone https://github.com/murari-1203/DocuMind.git

cd DocuMind
```

---

## Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

QDRANT_URL=your_qdrant_cluster_url

QDRANT_API_KEY=your_qdrant_api_key

GEMINI_API_KEY=your_gemini_api_key
```

---

## Run the Server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# 💡 How RAG Works

1. Upload one or more documents.
2. Extract text from the documents.
3. Split the text into semantic chunks.
4. Generate vector embeddings using Gemini.
5. Store embeddings in Qdrant.
6. User asks a question.
7. Convert the question into an embedding.
8. Perform semantic similarity search.
9. Retrieve the most relevant chunks.
10. Send retrieved context to Gemini Flash.
11. Generate an accurate, context-aware response.

---

# 🎯 Future Improvements

* 🔐 JWT Authentication
* 👥 Multi-user Knowledge Bases
* 🏢 Organization-level Document Collections
* 📑 Source Citations with Page Numbers
* 💬 Streaming AI Responses
* 🧠 Conversation Memory
* 📸 OCR Support for Scanned PDFs
* ⚡ Background Processing using BullMQ + Redis
* 🐳 Docker Support
* ☸️ Kubernetes Deployment
* 🔍 Hybrid Search (Keyword + Vector)
* 📊 Admin Dashboard
* 🔄 CI/CD Pipeline
* 📈 Document Analytics

---

# 🤝 Contributing

Contributions, issues, and feature requests are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Alapati Murari**

* GitHub: https://github.com/murari-1203
* LinkedIn: https://linkedin.com/in/alapati-murari-30ab9928a

---

## ⭐ If you found this project helpful, consider giving it a star!
