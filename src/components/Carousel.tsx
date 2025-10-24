import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Carousel.css";

interface CarouselProps {
  images: string[];
  interval?: number;
}

export default function Carousel({ images, interval = 5000 }: CarouselProps) {
  const [current, setCurrent] = useState(0);

  const timerRef = useRef<number>(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(nextSlide, interval);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(nextSlide, interval);
  };

  useEffect(() => {
    timerRef.current = setInterval(nextSlide, interval);
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [interval]);

  return (
    <div className="carousel">
      <div className="carousel-inner">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Slide ${index}`}
            className={`carousel-image ${index === current ? "active" : ""}`}
          />
        ))}
      </div>

      <button className="carousel-arrow left" onClick={prevSlide}>
        <ChevronLeft size={32} />
      </button>
      <button className="carousel-arrow right" onClick={nextSlide}>
        <ChevronRight size={32} />
      </button>

      <div className="carousel-dots">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`carousel-dot ${i === current ? "active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
