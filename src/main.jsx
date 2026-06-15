import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { TemaProvider } from "./context/TemaContext.jsx";
import { PostsProvider } from "./context/PostsContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <TemaProvider>
        <PostsProvider>
          <App />
        </PostsProvider>
      </TemaProvider>
    </HashRouter>
  </React.StrictMode>
);