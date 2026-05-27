import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getClimate } from "./climateSlice";

function ClimateBox() {
  const [place, setPlace] = useState("");

  const dispatch = useDispatch();

  const { info, isLoading, problem } = useSelector(
    (state) => state.climate
  );

  const searchWeather = () => {
    if (place.trim() !== "") {
      dispatch(getClimate(place));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Simple Weather Checker</h1>

      <input
        type="text"
        placeholder="Type city name"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />

      <button onClick={searchWeather}>
        Check
      </button>

      {isLoading && <p>Loading data...</p>}

      {problem && <p>{problem}</p>}

      {info && (
        <div>
          <h2>{info.name}</h2>

          <p>
            Temp: {info.main.temp} °C
          </p>

          <p>
            Condition: {info.weather[0].main}
          </p>
        </div>
      )}
    </div>
  );
}

export default ClimateBox;