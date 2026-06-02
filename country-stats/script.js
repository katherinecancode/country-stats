async function getStats() {
  const code = document.getElementById("countryInput").value.trim();

  const url = `https://api.worldbank.org/v2/country/${code}?format=json`;

  const response = await fetch(url);
  const data = await response.json();

  const country = data[1][0];

  if (country) {
    document.getElementById("result").innerHTML = `
      <h2>${country.name}</h2>
      <p>🌐 Region: ${country.region.value}</p>
      <p>💰 Income Level: ${country.incomeLevel.value}</p>
      <p>🏙️ Capital: ${country.capitalCity}</p>
      <p>🌎 Longitude/Latitude: ${country.longitude}, ${country.latitude}</p>
    `;
  } else {
    document.getElementById("result").innerHTML = "Country not found. Try a 2-letter code like US, GB, or JP.";
  }
}