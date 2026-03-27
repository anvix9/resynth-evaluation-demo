import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

const style = document.createElement('style')
style.textContent = `
  *, *::before, *::after {
    box-sizing: border-box;
  }

  :root {
    --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    --font-mono: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;
    --font-serif: Georgia, 'Times New Roman', serif;

    --color-background-primary: #ffffff;
    --color-background-secondary: #f5f5f0;
    --color-background-tertiary: #fafaf8;
    --color-background-info: #E6F1FB;
    --color-background-danger: #FCEBEB;
    --color-background-success: #E1F5EE;
    --color-background-warning: #FAEEDA;

    --color-text-primary: #1a1a1a;
    --color-text-secondary: #6b6b65;
    --color-text-tertiary: #9c9a92;
    --color-text-info: #185FA5;
    --color-text-danger: #A32D2D;
    --color-text-success: #0F6E56;
    --color-text-warning: #854F0B;

    --color-border-primary: rgba(0,0,0,0.4);
    --color-border-secondary: rgba(0,0,0,0.3);
    --color-border-tertiary: rgba(0,0,0,0.15);

    --border-radius-md: 8px;
    --border-radius-lg: 12px;
    --border-radius-xl: 16px;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --color-background-primary: #1a1a1a;
      --color-background-secondary: #252520;
      --color-background-tertiary: #111110;
      --color-background-info: #0C447C;
      --color-background-danger: #501313;
      --color-background-success: #04342C;
      --color-background-warning: #412402;

      --color-text-primary: #e8e6de;
      --color-text-secondary: #9c9a92;
      --color-text-tertiary: #73726c;
      --color-text-info: #85B7EB;
      --color-text-danger: #F09595;
      --color-text-success: #5DCAA5;
      --color-text-warning: #FAC775;

      --color-border-primary: rgba(255,255,255,0.4);
      --color-border-secondary: rgba(255,255,255,0.3);
      --color-border-tertiary: rgba(255,255,255,0.15);
    }
  }

  body {
    margin: 0;
    padding: 2rem 1rem;
    font-family: var(--font-sans);
    background: var(--color-background-tertiary);
    color: var(--color-text-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    font-family: inherit;
  }

  input[type="range"] {
    height: 4px;
    -webkit-appearance: none;
    appearance: none;
    background: var(--color-border-tertiary);
    border-radius: 2px;
    outline: none;
  }

  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--color-background-primary);
    border: 2px solid #7F77DD;
    cursor: pointer;
  }

  input[type="range"]::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--color-background-primary);
    border: 2px solid #7F77DD;
    cursor: pointer;
  }
`
document.head.appendChild(style)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
