# My Portfolio

Personal portfolio website of **Kyle Obsioma Omba**, built with plain HTML, CSS and JavaScript. It shows my IT24A projects, my skills and how to contact me.

## Pages

| Page | File | What it shows |
| --- | --- | --- |
| Home | `index.html` | Introduction |
| About | `about.html` | About me |
| Skills | `skills.html` | Tools and languages I use |
| Projects | `projects.html` | My five IT24A projects |
| Journey | `journey.html` | My learning journey |
| Contact | `contact.html` | Contact details, message form and a Leaflet map with 10 marked locations |

## Projects

1. **To-Do List** (`todolist.html`)
2. **Campus Map** (`campus-map.html`): a Leaflet map of NBSC with a clickable location list. Its pins are in `campus-map.json`.
3. **Weather App** (`weather-app.html`)
4. **OpenWeather Forecast** (`weather-forecast.html`)
5. **Weather Map** (`weather-map.html`)

## Contact map

The Contact page has a Leaflet map with 10 marked locations. Click a place in the list or a pin to see its popup, and use the layer button to switch between street and satellite view. To change the places, edit `contact-map.json` (each entry has `name`, `title`, `note`, `lat` and `lng`).

## Built with

- HTML, CSS and JavaScript
- [Leaflet](https://leafletjs.com/) with OpenStreetMap and Esri satellite tiles
- [OpenWeather API](https://openweathermap.org/api) through a small serverless proxy (`api/weather.js`)
- Hosted on [Vercel](https://vercel.com/)

## Run it locally

Most pages work by opening the folder with the VS Code **Live Server** extension. The weather pages need the proxy in `api/weather.js`, which only runs on Vercel, so they don't work on Live Server.

## Deploy on Vercel

1. Import this repository into Vercel.
2. In **Settings, then Environment Variables**, add `OPENWEATHER_API_KEY` with your OpenWeather key.
3. Redeploy.

The key stays in Vercel and is never written in the code, so don't put it in any file in this repository.

## Project structure

```
api/weather.js        weather proxy that keeps the API key off the page
campus-map.json       pins for the Campus Map
contact-map.json      the 10 pins for the Contact map
script.js             menu, footer year and contact form
style.css             styles for every page
*.html                the pages listed above
```

## Contact

- Email: omba.kayl@gmail.com
- GitHub: [Kayl-19](https://github.com/Kayl-19)
- Location: Zone 4, Mantibugao, Manolo Fortich, Bukidnon
