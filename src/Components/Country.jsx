import React, { useState } from "react";
import "./Country.css"; // Import the CSS file

const Country = ({ country, handleVisitedCountry }) => {
  const { name, capital, region, population, flags } = country;
  const [visit, setVisit] = useState(false);
  const handleVisit = () => {
    setVisit(!visit);
  };

  return (
    <div className="country-card">
      <img src={flags.png} alt={name.common} className="country-flag" />
      <h2 className="country-name">{name.common}</h2>
      <h4 className="country-capital">
        Capital: {capital ? capital[0] : "No capital"}
      </h4>
      <p className="country-region">Region: {region}</p>
      <p className="country-population">Population: {population}</p>
      <button onClick={handleVisit}>{visit ? "visited" : "I will go"}</button>
      <br />
      <br />
      <button onClick={() => handleVisitedCountry(country)}>
        Already visited
      </button>
      <p className="country-population">
        {visit ? "I have visited this country" : "I will visit this country"}
      </p>
    </div>
  );
};

export default Country;
