import { BoardProvider } from "./context/BoardContext.jsx";
import Header from "./components/Header.jsx";
import Board from "./components/Board.jsx";

export default function App() {
  return (
    <BoardProvider>
      <Header />
      <main>
        <Board />
      </main>
    </BoardProvider>
  );
}
