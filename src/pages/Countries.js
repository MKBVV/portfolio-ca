import { useEffect, useState } from 'react';
import axios from 'axios';
import { Row, Col } from 'react-bootstrap'; // Import Col for grid layout
import CountryCard from '../components/CountryCard';
import '../styling/Countries.scss'; // Import your SCSS for custom styles

const Countries = () => {
    const [countriesList, setCountriesList] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (countriesList.length === 0) {
            axios.get('https://restcountries.com/v3.1/all')
                .then(response => {
                    setCountriesList(response.data);
                })
                .catch(error => {
                    console.error(error);
                });
        }
    }, [countriesList.length]);

    const filteredCountries = countriesList.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleChange = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div className="countries-container">
            <input className="search-bar" placeholder='Search' onChange={handleChange} />
            <Row className="justify-content-center">
                {filteredCountries.map((country) => (
                    <Col md={4} sm={6} xs={12} key={country.ccn3}>
                        <CountryCard
                            flag={country.flags.png}
                            name={country.name.common}
                            region={country.region}
                        />
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default Countries;
