// import freshkart from "../../assets/images/ecommerce.png";
import weather from "../../assets/images/weather.png";
import portfolio from "../../assets/images/port.png";

import documentary from "../../assets/images/documentary.jpg";
import reel from "../../assets/images/reel.jpg";
import restaurant from "../../assets/images/restaurant.jpg"
import travel from "../../assets/images/travel.png"
import ecommerce from "../../assets/images/bs.png"


export const webProjects = [
    {
        id:1,
        image: ecommerce,
        title: "E-Commerce Website",
        description: "Responsive e-commerce storefront UI featuring product showcase grids, category filtering, and interactive cart controls.",
        tech: "HTML  • Bootstrap • JavaScript ",
    },

    {
        id:2,
        image: weather,
        title: "Weather App",
        description: "Real-time weather and AQI dashboard built with React, OpenWeatherMap APIs, Geolocation, and interactive Leaflet map layers.",
        category: "Web Application",
        tech: "React • API • CSS",
        Live: "https://weather-mu-one-61.vercel.app/",
        github: "https://github.com/Manan62004/weather"
    },

    {
        id:3,
        image: portfolio,
        title: "Portfolio",
        description: "Personal developer portfolio built with React and Bootstrap to showcase live web applications and technical skills.",
        category: "Personal Website",
        tech: "React • Bootstrap",
    },

    {
      id:4,
      image: travel,
      title: "Travel Website",
      description: "Responsive travel landing page featuring a live sale countdown timer, destination search filter, and booking inquiry modal",
      tech: "HTML • CSS • JavaScript",
      Live: "https://manan62004.github.io/travel-website/",
      github: "https://github.com/Manan62004/travel-website"

    },
];


export const videoProjects = [
  {
    id: 1,
    image: documentary,
    title: "YouTube Documentary",
    category: "Long Form Editing",
    tech: "Davinci Resolve",
  },
  {
    id: 2,
    image: reel,
    title: "Instagram Reel",
    category: "Short Form Content",
    tech: "Davinci Resolve",
  },
  {
    id: 3,
    image: restaurant,
    title: "Restaurant Promo",
    category: "Commercial Video",
    tech: "DaVinci Resolve",
  },
];

