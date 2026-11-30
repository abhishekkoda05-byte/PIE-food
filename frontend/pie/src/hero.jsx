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
    const [currentImage, setCurrentImage] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return undefined;

        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 3000);

        return () => clearInterval(timer);
    }, [currentImage, isPaused]);

    const goToImage = (index) => {
        setCurrentImage((index + heroImages.length) % heroImages.length);
    };

    return (
        <div
            className="hero hero-section"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsPaused(false);
                }
            }}
            role="group"
            aria-roledescription="carousel"
            aria-label="Featured food images"
        >
            <div className="hero-slides" aria-hidden="true">
                {heroImages.map((image, index) => (
                    <div
                        key={image}
                        className={`hero-slide${index === currentImage ? " is-active" : ""}`}
                        style={{ backgroundImage: `url(${image})` }}
                    />
                ))}
            </div>

            <h1 className="hero-title">Homemade food, made with love ❤️</h1>
            <p className="hero-subtitle">Discover delicious home-cooked food near you.</p>

            <div className="hero-controls">
                <button
                    type="button"
                    className="hero-nav hero-prev"
                    aria-label="Previous image"
                    onClick={() => goToImage(currentImage - 1)}
                >
                    <span aria-hidden="true">‹</span>
                </button>

                <div className="hero-dots" aria-label="Choose image">
                    {heroImages.map((image, index) => (
                        <button
                            key={image}
                            type="button"
                            className={`hero-dot${index === currentImage ? " is-active" : ""}`}
                            aria-label={`Show image ${index + 1} of ${heroImages.length}`}
                            aria-current={index === currentImage ? "true" : undefined}
                            onClick={() => goToImage(index)}
                        />
                    ))}
                </div>

                <button
                    type="button"
                    className="hero-nav hero-next"
                    aria-label="Next image"
                    onClick={() => goToImage(currentImage + 1)}
                >
                    <span aria-hidden="true">›</span>
                </button>
            </div>
        </div>
    );
}

export default Hero;