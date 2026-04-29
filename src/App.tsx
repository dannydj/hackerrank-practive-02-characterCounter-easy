import CharacterCounter from "./components/CharacterCounter";

export default function App() {
  return (
    <main className="app">
      <h1>Character Counter</h1>
      <CharacterCounter maxLength={100} label="Your message" />
    </main>
  );
}
