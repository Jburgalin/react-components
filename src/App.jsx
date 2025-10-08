const items = ['Apples', 'Bananas', 'Cherries'];

function Header() {
  return <h1>My Grocery List</h1>;
}

function List() {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <div>
      <Header />
      <List />
      <List /> {/* Render twice */}
    </div>
  );
}

export default App;
