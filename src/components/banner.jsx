import React, { useEffect, useRef } from 'react';
import gsap from 'gsap/all';

const Banner = () => {
  const marqueeInnerRef = useRef(null);

  useEffect(() => {
    let currentScroll = 0;
    let isScrollingDown = true;

    // Ensure elements are available before querying them
    const arrows = document.querySelectorAll(".arrow");

    const tween = gsap.to(marqueeInnerRef.current, {
      xPercent: -100,
      repeat: -1,
      duration: 20, // Adjusted duration for smoother animation
      ease: "linear"
    }).totalProgress(0.5);

    const onScroll = () => {
      if (window.scrollY > currentScroll) {
        isScrollingDown = true;
      } else {
        isScrollingDown = false;
      }

      gsap.to(tween, {
        timeScale: isScrollingDown ? 1 : -1,
      });

      arrows.forEach((arrow) => {
        if (isScrollingDown) {
          arrow.classList.remove("active");
        } else {
          arrow.classList.add("active");
        }
      });

      currentScroll = window.scrollY;
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className='main'>

      <section className="marquee">
        <div className="marquee_inner" ref={marqueeInnerRef}>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
          <div className="marquee_part">
            <p>Starbucks Freshness India</p>
            <div className="arrow">
              <img src="/arrow.svg" alt="arrow" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Banner;
