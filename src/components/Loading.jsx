import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const SVGLoading = ({ onLoadingComplete }) => {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const paths = svg.querySelectorAll('path');

    gsap.set(paths, { strokeDasharray: 1000, strokeDashoffset: 1000 });

    const timeline = gsap.timeline({
      onComplete: onLoadingComplete,
    });

    paths.forEach((path, index) => {
      timeline.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.inOut",
        delay: index * 0.2,
      }, 0);
    });

    timeline.to(svg, {
      duration: 1,
      opacity: 0,
      ease: "power2.inOut",
    });

  }, [onLoadingComplete]);

  return (
    <div style={styles.loader}>
      <svg ref={svgRef} width="200" height="200" viewBox="0 0 100 100">
        <path
          d="M10 50 Q 25 20, 50 50 T 90 50"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        <path
          d="M10 70 Q 25 40, 50 70 T 90 70"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};

const styles = {
  loader: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: 'black',
  },
};

export default SVGLoading;
