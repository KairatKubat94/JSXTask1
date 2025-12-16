// Part B: Fix JSX Errors

// Exercise B1
export function Header() {
  return (
    <div className="header">
      <h1 onClick={() => alert('Hello')}>Welcome</h1>
    </div>
  );
}

// Exercise B2
export function BadComponent() {
  return (
    <>
      <h1>Title</h1>
      <p>Subtitle</p>
    </>
  );
}

// Exercise B3
export function ImageCard() {
  return (
    <div className="card">
      <img src="/logo.png" alt="Logo" />
      <p>Logo of our app</p>
    </div>
  );
}

// Exercise B4
export function Status({ isOnline }) {
  return (
    <div>{isOnline ? <p>User is online</p> : <p>User is offline</p>}</div>
  );
}

// Exercise B5
export function UserCard({ name }) {
  return (
    <div>
      <h3>{name}</h3>
    </div>
  );
}

// Exercise B6
export function LoginForm() {
  return (
    <form>
      <label htmlFor="email" className="label">
        Email
      </label>
      <input id="email" type="email" />
    </form>
  );
}

// Exercise B7
export function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}

// Exercise B8
export function Box() {
  return <div style={{ backgroundColor: 'red', padding: '10px' }}>Warning</div>;
}

// Exercise B9
export function Counter({ handleClick }) {
  return <button onClick={handleClick}>Click me</button>;
}

// Exercise B10
export function HtmlBlock({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
