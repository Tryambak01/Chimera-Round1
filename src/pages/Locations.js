import { useEffect, useState } from "react";
import "./Characters.css";

function Locations() {
  const [info, setInfo] = useState({});
  const [results, setResults] = useState([]);

  useEffect(() => {
    async function fetchCharacters() {
      const response = await fetch("https://rickandmortyapi.com/api/location");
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
      <h1>Locations</h1>
      <p>Here are all the locations from Rick and Morty</p>
      {results &&
        results.map((result) => {
          return (
            <>
              <div>
                <h2>{result.name}</h2>
                <div className="split-view">
                  <div>
                    <p>Location's type : {result.type}</p>
                    <p>Dimension : {result.dimension}</p>
                    <p>Residents : {result.residents.length}</p>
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

export default Locations;
