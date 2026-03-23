import { languages } from "./languages";
import { useState } from "react";
import clsx from "clsx";
import { getFarewellText, getWord } from "./utils";
import Confetti from "react-confetti";

export default function App() {
  const [currentWord, setCurrentWord] = useState(() => getWord());
  console.log(currentWord);
  const [guessedLetters, setGuessedLetters] = useState([]);

  // if (guessedLetters.length > 0) {
  //   let wrongGuessCount = guessedLetters.reduce(
  //     (acc, letter) => (!currentWord.includes(letter) ? acc + 1 : acc ),
  //     0
  //   );
  // }

  const wrongGuessArray = guessedLetters.filter(
    (letter) => !currentWord.includes(letter)
  );
  const wrongGuessCount = wrongGuessArray.length;
  const isGameLost = wrongGuessCount === languages.length - 1;

  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const isGameOver = isGameLost || isGameWon;

  const languageElements = languages.map((language, index) => {
    const spanName = clsx("chip", wrongGuessCount > index && "lost");
    return (
      <span
        className={spanName}
        key={language.name}
        style={{
          backgroundColor: language.backgroundColor,
          color: language.color,
        }}
      >
        {language.name}
      </span>
    );
  });

  const letterElements = currentWord.split("").map((letter, index) => {
    const isGuessed = guessedLetters.includes(letter);

    const displayLetter = isGameLost || isGuessed ? letter.toUpperCase() : "";

    const diaplayClass = clsx("word", isGameLost && !isGuessed && "remaining");
    return (
      <span className={diaplayClass} key={index}>
        {displayLetter}
      </span>
    );
  });

  function addGuessedLetters(letter) {
    setGuessedLetters((prevGuessedLetters) =>
      prevGuessedLetters.includes(letter)
        ? prevGuessedLetters
        : [...prevGuessedLetters, letter]
    );
  }
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const alphabetArray = alphabet.split("");

  const keyboardElements = alphabetArray.map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);

    const buttonName = clsx({
      correct: isCorrect,
      wrong: isWrong,
      gameOver: isGameOver,
    });
    return (
      <button
        className={buttonName}
        onClick={() => addGuessedLetters(letter)}
        // disabled={isGameOver}
        key={letter}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessedIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  const gameStatus = clsx(
    "game-status",
    isGameWon && "won",
    isGameLost && "lost",
    !isGameOver && isLastGuessedIncorrect && "farewell"
  );

  function renderGameStatus() {
    if (isGameOver) {
      if (isGameWon) {
        return (
          <>
            <h2>You win!</h2>
            <p>Well done! 🎉</p>
          </>
        );
      } else {
        return (
          <>
            <h2>Game over!</h2>
            <p>You lose! Better start learning Assembly 😭</p>
          </>
        );
      }
    } else {
      const heading = isLastGuessedIncorrect
        ? getFarewellText(languages[wrongGuessCount - 1].name)
        : null;
      return <p>{heading}</p>;
    }
  }

  function resetGame() {
    setCurrentWord(getWord());
    setGuessedLetters([]);
  }
  return (
    <main>
      {isGameWon && <Confetti recycle={false} numberOfPieces={1000} />}
      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word in under 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <section className={gameStatus}>{renderGameStatus()}</section>
      <section className="language-chip">{languageElements}</section>
      <section className="current-word">{letterElements}</section>
      <section className="keyboard-keys">{keyboardElements}</section>
      <section className="new-game-button">
        {isGameOver && <button onClick={() => resetGame()}>New Game</button>}
      </section>
    </main>
  );
}
