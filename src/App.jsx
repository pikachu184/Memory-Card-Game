import { useState, useEffect } from "react";
import ScoreBoard from "./components/ScoreBoard";
import CardGrid from "./components/CardGrid";
import { shuffleCards } from "./utils/shuffle";

function App() {
  const [cards, setCards] = useState([]);
  const [clickedCards, setClickedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    fetchPokemon();
  }, []);
  

  const fetchPokemon = async () => {
    const pokemonList = [];

    for (let i = 1; i <= 12; i++) {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${i}`
      );

      const data = await response.json();

      pokemonList.push({
        id: data.id,
        name: data.name,
        image: data.sprites.front_default,
      });
    }

    setCards(shuffleCards(pokemonList));
  };

  const handleCardClick = (id) => {
    if (clickedCards.includes(id)) {
      setScore(0);
      setClickedCards([]);
    } else {
      const newScore = score + 1;

      setScore(newScore);

      if (newScore > bestScore) {
        setBestScore(newScore);
      }

      setClickedCards([...clickedCards, id]);
    }

    setCards(shuffleCards(cards));
  };

  return (
    <div className="app">
      <h1>Pokemon Memory Card Game</h1>

      <ScoreBoard
        score={score}
        bestScore={bestScore}
      />

      <CardGrid
        cards={cards}
        handleClick={handleCardClick}
      />
    </div>
  );
}

export default App;