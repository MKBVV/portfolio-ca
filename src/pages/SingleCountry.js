import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from 'axios';
import { Row, Col, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../styling/SingleCountry.scss';

const SingleCountry = () => {
    const { name } = useParams();
    const [country, setCountry] = useState(null);
    const [holidays, setHolidays] = useState([]);
    const API_KEY = 'DJHL3xV89x5F6Kpf93OkSGyAdaJ6tV18';

    useEffect(() => {
        axios.get(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
            .then((res) => {
                setCountry(res.data[0]);
                const countryCode = res.data[0]?.cca2;
                const currentYear = new Date().getFullYear();
                axios.get(`https://calendarific.com/api/v2/holidays?api_key=${API_KEY}&country=${countryCode}&year=${currentYear}`)
                    .then((res) => {
                        setHolidays(res.data.response.holidays ?? []);
                    })
                    .catch((e) => console.error(e));
            })
            .catch((e) => console.error(e));
    }, [name]);

    if (!country) return <div>Loading...</div>;

    const currencyCode = Object.keys(country.currencies)[0];
    const currency = Object.values(country.currencies)[0];

    return (
        <div className="single-country-container" style={{ marginTop: '100px' }}>
            <Row className="country-card">
                <Col md={4}>
                    <Image src={country.flags.png} alt={`${country.name.common}'s flag`} fluid className="country-flag" />
                </Col>
                <Col md={8} className="country-details">
                    <h1>{country.name.common}</h1>
                    <h2>Official name: {country.name.official}</h2>
                    <p><strong>Region:</strong> {country.region}</p>
                    {country.subregion && <p><strong>Sub-Region:</strong> {country.subregion}</p>}

                    <p><strong>Languages:</strong></p>
                    <ul>
                        {Object.values(country.languages).map((language, index) => (
                            <li key={index}>
                                <Link to={`/language/${language}`} >
                                    {language}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <p>
                        <strong>Currency:</strong> {currency.name}
                        <Link to={`/currency/${currencyCode}`} style={{ marginLeft: '5px' }}>
                            {currency.symbol}
                        </Link>
                    </p>
                </Col>
            </Row>

            <div className="holidays-card">
                <h3>Holidays</h3>
                <ul>
                    {holidays.length > 0 ? (
                        holidays.map((holiday) => (
                            <li key={holiday.id}>{holiday.name} on {holiday.date.iso}</li>
                        ))
                    ) : (
                        <p>No holidays found for this year.</p>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default SingleCountry;
