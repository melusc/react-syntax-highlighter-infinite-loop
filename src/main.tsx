import { createRoot } from 'react-dom/client'
import {LightAsync as SyntaxHighlighter} from "react-syntax-highlighter";

createRoot(document.getElementById('root')!).render(
  <SyntaxHighlighter language="constructor">yo</SyntaxHighlighter>,
)
