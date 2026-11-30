import { useState, useEffect } from "react";
import "./assets/css/Hero.css";

const heroImages = [
    "https://i.pinimg.com/1200x/8b/8b/6f/8b8b6fde59e826cb046ada11ab50c350.jpg",
    "https://i.pinimg.com/1200x/32/8f/26/328f26bb568f31581dbece8a2cfe5c45.jpg",
     "https://i.pinimg.com/736x/a9/81/56/a98156639fee9b1059215b1b2015e54c.jpg",
    "https://i.pinimg.com/736x/3e/e4/f9/3ee4f9331d2366be5d94df075e7c28a4.jpg",
    "https://i.pinimg.com/736x/ff/b2/60/ffb2603afba4e8ceb87be95ba67695fa.jpg"    
];

function Hero() {
    const [currentImage, setcurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setcurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 3000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div
            className="hero hero-section"
            style={{
                backgroundImage: `url(${heroImages[currentImage]})`
            }}
        >
            <h1 className="hero-title">Homemade food, made with love ❤️</h1>
            <p className="hero-subtitle">Discover delicious home-cooked food near you.</p>
           
        </div>
    );
}

export default Hero;