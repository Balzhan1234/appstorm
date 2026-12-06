export const cities = [
  { name: "Алматы", lat: 43.2389, lon: 76.8897 },
  { name: "Астана", lat: 51.1694, lon: 71.4491 },
  { name: "Шымкент", lat: 42.3417, lon: 69.5901 },
  { name: "Тараз", lat: 42.9000, lon: 71.3667 },
  { name: "Түркістан", lat: 43.2973, lon: 68.2518 }
];

export async function getWeather(index: number) {
  const city = cities[index];

  const url =
    "https://api.open-meteo.com/v1/forecast" +
    "?latitude=" + city.lat +
    "&longitude=" + city.lon +
    "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m" +
    "&timezone=auto";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Ауа райын алу мүмкін болмады");
  }

  const data = await response.json();

  return data.current;
}

export function weatherText(code: number) {
  if (code === 0) return "Ашық аспан";
  if (code <= 3) return "Бұлтты";
  if (code <= 48) return "Тұман";
  if (code <= 67) return "Жаңбыр";
  if (code <= 77) return "Қар";
  if (code <= 82) return "Нөсер";
  if (code <= 86) return "Қар жаууы";
  return "Найзағай";
}
