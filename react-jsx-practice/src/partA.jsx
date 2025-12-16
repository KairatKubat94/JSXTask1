// Part A: Rewrite JSX without JSX

// Exercise A1
export function ExerciseA1() {
  return React.createElement('h1', null, 'Hello, React!');
}

// Exercise A2
export function ExerciseA2() {
  return React.createElement(
    'div',
    { className: 'card' },
    React.createElement('h2', null, 'Profile'),
    React.createElement('p', null, 'Welcome to your profile page.')
  );
}

// Exercise A3
export function ExerciseA3() {
  const name = 'Nurlan';
  const age = 42;
  return React.createElement('p', null, `${name} is ${age} years old.`);
}

// Exercise A4
export function ExerciseA4({ name }) {
  return React.createElement(
    'div',
    { className: 'greeting' },
    React.createElement('h1', null, `Hello, ${name}!`)
  );
}

// Exercise A5
export function ExerciseA5({ items }) {
  return React.createElement(
    'ul',
    null,
    items.map((topic, index) =>
      React.createElement('li', { key: index }, topic)
    )
  );
}

// Exercise A6
export function Button({ label }) {
  return React.createElement('button', { className: 'btn' }, label);
}

export function App() {
  return React.createElement(
    'div',
    { className: 'app' },
    React.createElement('h1', null, 'My App'),
    React.createElement(Button, { label: 'Click me' })
  );
}

// Exercise A7
export function ExerciseA7() {
  return React.createElement(
    'div',
    { style: { padding: '10px', borderRadius: '8px' } },
    'Inline styled box'
  );
}

// Exercise A8
export function Info() {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement('h2', null, 'Title'),
    React.createElement('p', null, 'Description text here.')
  );
}
