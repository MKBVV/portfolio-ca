import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../styling/CountryCard.scss';

const CountryCard = (props) => {
    const { name, flag, region } = props;

    return (
        <Card className="my-2 country-card">
            <Card.Img className='country-card-img' src={flag} variant='top' />
            <Card.Body className="country-card-body">
                <Card.Title>
                    <Link to={`/country/${name}`}>{name}</Link>
                </Card.Title>
                <p>Region: {region}</p>
            </Card.Body>
        </Card>
    );
};

export default CountryCard;
