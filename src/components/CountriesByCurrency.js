import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import CountryCard from "./CountryCard";
import { Row, Col } from 'react-bootstrap';

const CountriesByCurrency = () => {
    const { currencyCode } = useParams();
    const [countries, setCountries] = useState([]);

    useEffect(() => {
        axios.get(`https://restcountries.com/v3.1/currency/${currencyCode}`)
            .then(res => setCountries(res.data))
            .catch(console.error);
    }, [currencyCode]);

    return (
        <div className="countries-container" style={{ marginLeft: '15px'}}>
            <h2>Countries using {currencyCode} currency</h2>
            <Row>
                {countries.map((country, idx) => (
                    <Col key={idx} md={4}>
                        <CountryCard 
                            name={country.name.common} 
                            flag={country.flags.png} 
                            region={country.region} 
                        />
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default CountriesByCurrency;
