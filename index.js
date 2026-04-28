const { useState, useEffect } = React;

function WeatherApp() {

  
  const [city, setCity]       = useState("Delhi");
  const [weather, setWeather] = useState(null);    
  const [loading, setLoading] = useState(false);     
  const [error, setError]     = useState(null);      

  
  useEffect(() => {

    async function fetchWeather() {
      setLoading(true);
      setError(null);
      setWeather(null);

      try {
        
        const geo = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1&format=json");
        const geoData = await geo.json();
        if (!geoData.results) throw new Error("City not found!");

        const { latitude, longitude, name, country } = geoData.results[0];

        
        const wx = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,apparent_temperature,weathercode,windspeed_10m,relativehumidity_2m&timezone=auto");
        const wxData = await wx.json();

        setWeather({ ...wxData.current, label: name + ", " + country });

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();

  }, [city]); 

  function handleSearch() {
    const val = document.getElementById("cityInput").value;
    if (val) setCity(val);  
  }

  return (
    <div>
      <h1>Weather App</h1>

      <input id="cityInput" defaultValue="Delhi" placeholder="Enter city" />
      <button onClick={handleSearch}>Search</button>

      <br /><br />

      {loading && <p>Loading...</p>}
      {error   && <p>Error: {error}</p>}

      {weather && (
        <div>
          <h2>{weather.label}</h2>
          <p>Temperature : {Math.round(weather.temperature_2m)} °C</p>
          <p>Feels Like  : {Math.round(weather.apparent_temperature)} °C</p>
          <p>Humidity    : {weather.relativehumidity_2m} %</p>
          <p>Wind Speed  : {Math.round(weather.windspeed_10m)} km/h</p>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<WeatherApp />);