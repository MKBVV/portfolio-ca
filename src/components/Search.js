import { useState } from "react";
import axios from "axios";
import { Button } from "react-bootstrap";
import '../styling/GiphyViewer.scss';

const Search = (props) => {
  const setGifs = props.setGifs;
  const [searchTerm, setSearchTerm] = useState("");

  const GIPHY_URL = "https://api.giphy.com/v1/gifs";
  const API_KEY = "mz12TZAlHwSltUweur2regemzN8AwC2j";

  const searchGifs = () => {
    if (!searchTerm) {
      alert("Please enter a search term");
      return;
    }

    axios
      .get(`${GIPHY_URL}/search?api_key=${API_KEY}&q=${searchTerm}`)
      .then((response) => {
        setGifs(response.data.data);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleClick = () => {
    searchGifs();
  };

  const handleKeyUp = (e) => {
    if (e.key === "Enter") {
      searchGifs();
    }
  };

  return (
    <div className="search-bar">
      <input
        onKeyUp={handleKeyUp}
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Search GIFs"
        className="search-input"
      />
      <Button className="ms-2" variant="primary" onClick={handleClick}>
        Search
      </Button>
    </div>
  );
};

export default Search;
