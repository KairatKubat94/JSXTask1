import React from 'react';
import ReactDOM from 'react-dom/client';

import { ExerciseA1, ExerciseA2, ExerciseA3 } from './partA';
import { Header, BadComponent, ImageCard } from './PartB';
import { ExerciseC1, ExerciseC2, ExerciseC3 } from './PartC';

import './style.css'; // если есть стили

function App() {
  return (
    <div>
      <h1>React JSX Practice</h1>

      <section>
        <h2>Part A</h2>
        <ExerciseA1 />
        <ExerciseA2 />
        <ExerciseA3 />
      </section>

      <section>
        <h2>Part B</h2>
        <Header />
        <BadComponent />
        <ImageCard />
      </section>

      <section>
        <h2>Part C</h2>
        <ExerciseC1 />
        <ExerciseC2 />
        <ExerciseC3 />
      </section>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
