import React, { useEffect, useState } from "react";
import Country from "./Country";
import "./Countries.css";

const Countries = () => {
  const [country, setCountry] = useState([]);
  const [visitedCountry, setVisitedCountry] = useState([]);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,area,flags"
    )
      .then((res) => res.json())
      .then((data) => setCountry(data));
  }, []);

  const handleVisitedCountry = (c) => {
    const newVisitedCountry = [...visitedCountry, c];
    setVisitedCountry(newVisitedCountry);
  };

  return (
    <div>
      <div>
        Visited countries:
        <ul>
          {visitedCountry.map((country, index) => (
            <li key={index}>{country.name.common}</li>
          ))}
        </ul>
      </div>
      <div className="countries-grid">
        {country.map((c) => (
          <Country
            key={c.name.common}
            country={c}
            handleVisitedCountry={handleVisitedCountry}
          />
        ))}
      </div>
    </div>
  );
};

export default Countries;
