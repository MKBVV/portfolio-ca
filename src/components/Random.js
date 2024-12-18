import { Button } from "react-bootstrap";
import axios from "axios";
import '../styling/GiphyViewer.scss';

const Random = (props) => {
  const setGifs = props.setGifs;

  const GIPHY_URL = "https://api.giphy.com/v1/gifs";
  const API_KEY = "mz12TZAlHwSltUweur2regemzN8AwC2j";

  const getRandom = () => {
    axios
      .get(`${GIPHY_URL}/random?api_key=${API_KEY}`)
      .then((response) => {
        setGifs([response.data.data]);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="random-button">
      <Button className="ms-2" variant="primary" onClick={getRandom}>
        Random
      </Button>
    </div>
  );
};

export default Random;
