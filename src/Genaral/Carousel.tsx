import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    img: "https://i.pinimg.com/736x/5b/34/27/5b34279d85b20cff9fe3d55917ad6755.jpg",
  },
  {
    id: 2,
    img: "https://i.pinimg.com/736x/96/57/a5/9657a59ba3ac24d8ca485737decf5e61.jpg",
  },
  {
    id: 3,
    img: "https://i.pinimg.com/736x/2c/3e/34/2c3e3405efefab435ffe50c44125f666.jpg",
  },
  {
    id: 4,
    img: "https://i.pinimg.com/736x/24/33/ca/2433ca40bc35897f6e2351e28a82fa00.jpg",
  },
  {
    id: 4,
    img: "https://i.pinimg.com/1200x/f1/6c/5f/f16c5f4c9a1d32f1da2089ef52360d89.jpg",
  },
];

export default function Carousel() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false, duration: 40 },
    [Autoplay({ delay: 3500, stopOnInteraction: false })],
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <div
      className="relative w-full max-w-4xl mx-auto my-8"
      style={{
        borderRadius: 20,
        overflow: "hidden",
        border: "1.5px solid rgba(255,200,60,0.35)",
        background: "#12051f",
        boxShadow: "0 8px 48px rgba(0,0,0,0.55)",
      }}
    >
      {/* Corner frames */}
      <CornerFrames />

      {/* Slide counter */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          zIndex: 20,
          fontFamily: "'Nunito', sans-serif",
          fontSize: 11,
          color: "rgba(255,220,120,0.75)",
          background: "rgba(18,5,31,0.75)",
          border: "1px solid rgba(255,200,60,0.25)",
          borderRadius: 999,
          padding: "3px 12px",
          letterSpacing: 1,
        }}
      >
        {selectedIndex + 1} / {slides.length}
      </div>

      {/* Embla viewport */}
      <div ref={emblaRef} style={{ overflow: "hidden", borderRadius: 18 }}>
        <div style={{ display: "flex" }}>
          {slides.map((slide) => (
            <div
              key={slide.id}
              style={{
                flex: "0 0 100%",
                minWidth: 0,
                height: 420,
                position: "relative",
              }}
            >
              <img
                src={slide.img}
                alt={`Astrology slide ${slide.id}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              {/* Gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(18,5,31,0.88) 0%, rgba(18,5,31,0.12) 55%, transparent 100%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Caption */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "20px 24px 20px",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(18,5,31,0.75)",
            border: "1px solid rgba(255,200,60,0.3)",
            borderRadius: 10,
            padding: "9px 18px",
          }}
        >
          <Diamond />
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 13,
              color: "#f5c518",
              letterSpacing: "0.8px",
            }}
          >
            Welcome to Sri Raghavendra Shastri
          </span>
          <Diamond />
        </div>
      </div>

      {/* Dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          right: 20,
          zIndex: 20,
          display: "flex",
          gap: 6,
        }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              background:
                i === selectedIndex ? "#f5c518" : "rgba(255,200,60,0.3)",
              transform: i === selectedIndex ? "scale(1.3)" : "scale(1)",
              transition: "background 0.2s, transform 0.2s",
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Prev / Next buttons */}
      <NavButton direction="left" onClick={scrollPrev} />
      <NavButton direction="right" onClick={scrollNext} />
    </div>
  );
}

/* ── Sub-components ── */

const Diamond = () => (
  <div
    style={{
      width: 7,
      height: 7,
      background: "#f5c518",
      transform: "rotate(45deg)",
      flexShrink: 0,
      boxShadow: "0 0 5px rgba(245,197,24,0.5)",
    }}
  />
);

const NavButton = ({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    aria-label={direction === "left" ? "Previous slide" : "Next slide"}
    style={{
      position: "absolute",
      top: "50%",
      [direction === "left" ? "left" : "right"]: 14,
      transform: "translateY(-50%)",
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "rgba(18,5,31,0.82)",
      border: "1.5px solid rgba(255,200,60,0.4)",
      color: "#f5c518",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 20,
      transition: "background 0.2s, border-color 0.2s",
    }}
    onMouseEnter={(e) => {
      (e.currentTarget as HTMLButtonElement).style.background =
        "rgba(245,197,24,0.15)";
      (e.currentTarget as HTMLButtonElement).style.borderColor =
        "rgba(255,200,60,0.8)";
    }}
    onMouseLeave={(e) => {
      (e.currentTarget as HTMLButtonElement).style.background =
        "rgba(18,5,31,0.82)";
      (e.currentTarget as HTMLButtonElement).style.borderColor =
        "rgba(255,200,60,0.4)";
    }}
  >
    {direction === "left" ? (
      <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
    ) : (
      <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
    )}
  </button>
);

const CornerFrames = () => {
  const corners = [
    {
      top: 10,
      left: 10,
      borderTop: true,
      borderLeft: true,
      borderRadius: "4px 0 0 0",
    },
    {
      top: 10,
      right: 10,
      borderTop: true,
      borderRight: true,
      borderRadius: "0 4px 0 0",
    },
    {
      bottom: 10,
      left: 10,
      borderBottom: true,
      borderLeft: true,
      borderRadius: "0 0 0 4px",
    },
    {
      bottom: 10,
      right: 10,
      borderBottom: true,
      borderRight: true,
      borderRadius: "0 0 4px 0",
    },
  ] as const;

  return (
    <>
      {corners.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 22,
            height: 22,
            zIndex: 15,
            pointerEvents: "none",
            ...c,
            borderTop: (c as any).borderTop
              ? "2px solid rgba(255,200,60,0.6)"
              : undefined,
            borderLeft: (c as any).borderLeft
              ? "2px solid rgba(255,200,60,0.6)"
              : undefined,
            borderRight: (c as any).borderRight
              ? "2px solid rgba(255,200,60,0.6)"
              : undefined,
            borderBottom: (c as any).borderBottom
              ? "2px solid rgba(255,200,60,0.6)"
              : undefined,
          }}
        />
      ))}
    </>
  );
};
