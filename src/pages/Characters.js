import { useEffect, useState } from "react";
import "./Characters.css";

function Characters() {
  const [info, setInfo] = useState({});
  const [results, setResults] = useState([]);
  const [species, setSpecies] = useState("");
  const [Status, setStatus] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    async function fetchCharacters() {
      const response = await fetch("https://rickandmortyapi.com/api/character");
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

  const handleSearchByFilter = async (event) => {
    event.preventDefault();
    const response = await fetch(
      `https://rickandmortyapi.com/api/character?species=${species}&status=${Status}&gender=${gender}`
    );
    const results = await response.json();
    console.log(results);
    setInfo(results.info);
    setResults(results.results);
  };

  const handleStatusChange = (event) => {
    event.preventDefault();
    setStatus(event.target.value);
    console.log(Status);
  };

  const handleSpeciesChange = (event) => {
    event.preventDefault();
    setSpecies(event.target.value);
    console.log(species);
  };

  const handleGenderChange = (event) => {
    event.preventDefault();
    setGender(event.target.value);
    console.log(gender);
  };

  return (
    <div>
      <h1 className="class1">Characters</h1>
      <div className="class1">
        <h3>Apply Filters</h3>
        <form onSubmit={handleSearchByFilter}>
          <p>
            <label>Species : </label>
            <input type="text" value={species} onChange={handleSpeciesChange} />
          </p>
          <p>
            <label>Status : </label>
            <input type="text" value={Status} onChange={handleStatusChange} />
          </p>
          <p>
            <label>Gender : </label>
            <input type="text" value={gender} onChange={handleGenderChange} />
          </p>
          <button type="onSubmit">Search Characters with Filters</button>
        </form>
      </div>
      <p>Here are all of the Characters present in Rick and Morty</p>
      {results &&
        results.map((result) => {
          return (
            <>
              <div>
                <h2>{result.name}</h2>
                <div className="split">
                  <div>
                    <img
                      src={result.image}
                      alt="character"
                      width="140"
                      height="140"
                    />
                  </div>
                  <div>
                    <p>Location: {result.location.name}</p>
                    <p>Status : {result.status}</p>
                    <p>Species: {result.species}</p>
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

export default Characters;
