import { useEffect, useState } from "react";
import "./Characters.css";

function Episodes() {
  const [info, setInfo] = useState({});
  const [results, setResults] = useState([]);

  useEffect(() => {
    async function fetchCharacters() {
      const response = await fetch("https://rickandmortyapi.com/api/episode");
      const results = await response.json();
      console.log(results);
      setInfo(results.info);
      setResults(results.results);
    }

    fetchCharacters();
  }, []);

  const handlePreviousClick = async () => {
    if (info.prev) {
      const response = await fetch(info.prev);
      const results = await response.json();
      console.log(results);
      setInfo(results.info);
      setResults(results.results);
    }
  };

  const handleNextClick = async () => {
    if (info.next) {
      const response = await fetch(info.next);
      const results = await response.json();
      console.log(results);
      setInfo(results.info);
      setResults(results.results);
    }
  };

  return (
    <div>
      <h1>Episodes</h1>
      <p>Here are all the episodes from Rick and Morty</p>
      {results &&
        results.map((result) => {
          return (
            <>
              <div>
                <h2>{result.name}</h2>
                <div className="split-view">
                  <div>
                    <p>Episode's air date : {result.air_date}</p>
                    <p>Episode Number : {result.episode}</p>
                  </div>
                </div>
              </div>
            </>
          );
        })}
      <div className="split1">
        <button onClick={handlePreviousClick}>Prev</button>
        <button onClick={handleNextClick}>Next</button>
      </div>
    </div>
  );
}

export default Episodes;
