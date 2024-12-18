import { useEffect, useState } from "react";
import axios from "axios";
import { Card, Row, Dropdown } from "react-bootstrap";
import Search from "./Search";
import ViewTrending from "./ViewTrending";
import Random from "./Random";
import '../styling/GiphyViewer.scss';

const GIPHY_URL = "https://api.giphy.com/v1/gifs";
const API_KEY = "mz12TZAlHwSltUweur2regemzN8AwC2j";

const GifCard = (props) => {
  return (
    <Card className="gif-card">
      <Card.Img
        variant="top"
        src={props.image}
        className="gif-image"
      />
      <Card.Body>
        <Card.Title className="gif-title">
          <a href={props.url} target="_blank" rel="noopener noreferrer">
            {props.title}
          </a>
        </Card.Title>
      </Card.Body>
    </Card>
  );
};

const LimitDropDown = (props) => {
  const setLimit = props.setLimit;

  const handleSelect = (eventKey) => {
    setLimit(Number(eventKey));
  };

  return (
    <Dropdown onSelect={handleSelect} className="limit-dropdown">
      <Dropdown.Toggle variant="success">Result Limit</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item eventKey={20}>15</Dropdown.Item>
        <Dropdown.Item eventKey={40}>20</Dropdown.Item>
        <Dropdown.Item eventKey={60}>25</Dropdown.Item>
        <Dropdown.Item eventKey={80}>30</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};

const GiphyViewer = () => {
  const [gifs, setGifs] = useState([]);
  const [limit, setLimit] = useState(20);

  useEffect(() => {
    axios
      .get(`${GIPHY_URL}/trending?api_key=${API_KEY}&limit=${limit}`)
      .then((response) => {
        setGifs(response.data.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [limit]);

  return (
    <div className="giphy-viewer">
      <Row className="giphy-controls">
        <Search setGifs={setGifs} />
        <ViewTrending setGifs={setGifs} />
        <Random setGifs={setGifs} />
        <LimitDropDown setLimit={setLimit} />
      </Row>
      <Row xs={1} md={2} lg={3} className="giphy-cards">
        {gifs.map((gif) => (
          <GifCard
            key={gif.id}
            image={gif.images.fixed_width.url}
            title={gif.title}
            url={gif.url}
          />
        ))}
      </Row>
    </div>
  );
};

export default GiphyViewer;
