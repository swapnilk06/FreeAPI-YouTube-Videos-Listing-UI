# YouTube Videos Listing UI

An interactive, responsive video browsing application built with React 19 and Vite 8. This project fetches real-world YouTube data via the FreeAPI endpoint and presents it in a sleek, bold, card-based user interface.


### Key Features

Dynamic Data Fetching: Consumes the public FreeAPI to retrieve and display video thumbnails, titles, and metadata.

Seamless Pagination: Built-in Previous and Next controls for smooth content navigation.

Robust State Management: Efficiently handles asynchronous fetch operations and gracefully displays error states if network requests fail.

Modern UI/UX: Utilizes a custom CSS architecture to deliver a bold, highly responsive card layout that adapts beautifully across devices.

### Tech Stack
Frontend Framework: React 19
Build Tool: Vite 8
Language: JavaScript (ES Modules)
Styling: Custom Vanilla CSS

### Tree

```
main.jsx (Entry Point)
  └── App.jsx (Main Logic & Layout)
       ├── State Management (videos, page, error)
       ├── Async API Fetching (useEffect)
       └── UI Render:
            ├── Header
            ├── Error Boundary / Messages
            ├── Responsive Video Grid (Cards)
            └── Pagination Controls
```

# Works 

Mounting: src/main.jsx initializes the React DOM and mounts the App component.

State Initialization: App.jsx sets up local state variables for videos (array), page (number), and error (string/boolean).

Data Fetching: A useEffect hook listens for changes to the page state. When triggered, it executes an asynchronous function to fetch the paginated data from FreeAPI.

Rendering & Styling: The retrieved data is mapped into individual video cards. The layout, theme colors, hover effects, and responsive breakpoints are strictly controlled by custom CSS variables in src/App.css.


### Project Structure

```
Youtube_Videos/
├── public/                 # Static assets (favicons, icons)
│   ├── favicon.svg
│   └── icons.svg
├── src/                    # Source code
│   ├── App.css             # Custom theme variables and responsive layout rules
│   ├── App.jsx             # Core application logic, state, and UI mapping
│   └── main.jsx            # React root injection
├── .gitignore
├── eslint.config.js        # Linter rules for code quality
├── index.html              # Main HTML template
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite bundler configuration
```

### API Integration

Here is a completely rewritten and polished version of your README. It elevates the professional tone, highlights your focus on clean UI design and robust JavaScript state management, and formats everything into a clean, developer-friendly layout.

🎬 FreeAPI YouTube Gallery
An interactive, responsive video browsing application built with React 19 and Vite 8. This project fetches real-world YouTube data via the FreeAPI endpoint and presents it in a sleek, bold, card-based user interface.

✨ Key Features
Dynamic Data Fetching: Consumes the public FreeAPI to retrieve and display video thumbnails, titles, and metadata.

Seamless Pagination: Built-in Previous and Next controls for smooth content navigation.

Robust State Management: Efficiently handles asynchronous fetch operations and gracefully displays error states if network requests fail.

Modern UI/UX: Utilizes a custom CSS architecture to deliver a bold, highly responsive card layout that adapts beautifully across devices.

🛠️ Tech Stack
Frontend Framework: React 19

Build Tool: Vite 8

Language: JavaScript (ES Modules)

Styling: Custom Vanilla CSS

🏗️ Architecture & Data Flow
The application relies on a streamlined unidirectional data flow, managed entirely within functional components using React Hooks.

Component Tree
Plaintext
main.jsx (Entry Point)
  └── App.jsx (Main Logic & Layout)
       ├── State Management (videos, page, error)
       ├── Async API Fetching (useEffect)
       └── UI Render:
            ├── Header
            ├── Error Boundary / Messages
            ├── Responsive Video Grid (Cards)
            └── Pagination Controls
How It Works Under the Hood
Mounting: src/main.jsx initializes the React DOM and mounts the App component.

State Initialization: App.jsx sets up local state variables for videos (array), page (number), and error (string/boolean).

Data Fetching: A useEffect hook listens for changes to the page state. When triggered, it executes an asynchronous function to fetch the paginated data from FreeAPI.

Rendering & Styling: The retrieved data is mapped into individual video cards. The layout, theme colors, hover effects, and responsive breakpoints are strictly controlled by custom CSS variables in src/App.css.

📂 Project Structure
Plaintext
Youtube_Videos/
├── public/                 # Static assets (favicons, icons)
│   ├── favicon.svg
│   └── icons.svg
├── src/                    # Source code
│   ├── App.css             # Custom theme variables and responsive layout rules
│   ├── App.jsx             # Core application logic, state, and UI mapping
│   └── main.jsx            # React root injection
├── .gitignore
├── eslint.config.js        # Linter rules for code quality
├── index.html              # Main HTML template
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite bundler configuration
📡 API Integration
This project is powered by the public YouTube endpoint from FreeAPI.

Endpoint:
GET [https://api.freeapi.app/api/v1/public/youtube/videos](https://api.freeapi.app/api/v1/public/youtube/videos)

Active Query Parameters:

page: Dynamically controlled by the pagination state.

limit=12: Restricts the payload to 12 videos per request for optimal grid layout.

query=javascript: Targets videos specifically related to JavaScript development.

sortBy=mostLiked: Orders the fetched results by user engagement.

