import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import MouseTracker from './component/MouseTracker';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      <MouseTracker render={(history) => (
        <>
          {history.map((point, index) => {
            const opacity = history.length > 0 ? (index + 1) / history.length : 0;
            const size = history.length > 0 ? ((index + 1) / history.length) * 16 : 0;

            return (
              <div
                key={point.id}
                style={{
                  position: 'fixed',
                  left: point.x,
                  top: point.y,
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: '#00ffcc',
                  borderRadius: '50%',
                  pointerEvents: 'none',
                  transform: 'translate(-50%, -50%)',
                  opacity,
                  boxShadow: `0 0 ${size}px #00ffcc`,
                  transition: 'transform 0.01s linear',
                }}
              />
            );
          })}
        </>
      )} />
    </div>

    <App />
  </StrictMode>,
)
