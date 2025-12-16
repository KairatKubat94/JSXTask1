// Part C: JSX Practice

// ------------------------
// Easy Level
// ------------------------

export function ExerciseC1() {
  return (
    <div>
      <h1>Welcome to Engineering College</h1>
    </div>
  );
}

export function ExerciseC2() {
  const firstName = "Nurlan";
  const lastName = "Shaidullaev";
  return <p>Hello, {firstName} {lastName}!</p>;
}

export function ExerciseC3() {
  return (
    <div className="header">
      <h1 onClick={() => alert('Hi')}>Click me</h1>
    </div>
  );
}

export function ExerciseC4() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome to the course</p>
    </>
  );
}

export function ExerciseC5() {
  return (
    <div>
      <img src="/avatar.png" alt="Avatar" />
      <br />
      <span>Student</span>
    </div>
  );
}

export function ExerciseC13() {
  function handleClick() {
    console.log("Clicked!");
  }
  return <button onClick={() => handleClick()}>Click me</button>;
}

export function ExerciseC22({ name }) {
  return (
    <div>
      <h3>{name}</h3>
    </div>
  );
}

export function ExerciseC23() {
  return (
    <div>
      {/* Main title of the page */}
      <h1>JSX Practice</h1>
    </div>
  );
}

// ------------------------
// Medium Level
// ------------------------

export function ExerciseC6() {
  return (
    <div className="card">
      <h2>Profile</h2>
      <p>Welcome to your profile page.</p>
    </div>
  );
}

export function StudentCard({ name, group }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>Group: {group}</p>
    </div>
  );
}

export function CourseInfo({ title, credits }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Credits: {credits}</p>
    </div>
  );
}

export function Status({ isOnline }) {
  return <p>{isOnline ? "Online" : "Offline"}</p>;
}

export function Notification({ count }) {
  return (
    <div>
      <h2>Notifications</h2>
      {count > 0 && <p>You have {count} new notifications</p>}
    </div>
  );
}

export function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}

export function SelectButton() {
  function handleSelect(id) {
    console.log("Selected id:", id);
  }
  return <button onClick={() => handleSelect(5)}>Select student</button>;
}

export function WarningBox() {
  return <div style={{ backgroundColor: 'yellow', padding: '10px' }}>Warning!</div>;
}

export function Info() {
  return (
    <>
      <h2>About the course</h2>
      <p>This course teaches React basics.</p>
    </>
  );
}

export function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-body">{children}</div>
    </div>
  );
}

export function JSXTopicCard() {
  return (
    <Card title="JSX Topic">
      <p>We are learning JSX today.</p>
    </Card>
  );
}

export function UserProfileSpread({ name, age, group }) {
  return <div>{name} - {age} - {group}</div>;
}

export function Access({ isAdmin }) {
  const message = isAdmin ? "Welcome, admin!" : "Access denied";
  return <p>{message}</p>;
}

export function NameInput({ name, setName }) {
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Hello, {name}</p>
    </div>
  );
}

export function Dashboard({ user, notifications }) {
  return (
    <div>
      <h1>{user.name}'s Dashboard</h1>
      {notifications.length > 0 && <p>You have {notifications.length} new notifications.</p>}
    </div>
  );
}

export function Example() {
  const a = 2;
  const b = 3;
  return (
    <div>
      <p>{a + b}</p>
      <p>{a > b ? "a is bigger" : "b is bigger or equal"}</p>
      <p>{false && "This text"}</p>
    </div>
  );
}

// ------------------------
// Hard Level
// ------------------------

export function StudentList({ students }) {
  return React.createElement(
    'ul',
    null,
    students.map((name, index) => React.createElement('li', { key: index }, name))
  );
}

export function HtmlBlock({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
