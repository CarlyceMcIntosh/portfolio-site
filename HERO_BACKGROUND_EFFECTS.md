# Hero Background Effects - Complete Code Reference

This file contains all the hero background effects you can swap in/out. Each effect is ready to copy-paste into your `Hero.jsx` component.

---

## 1. Animated Grid Pattern

**Style:** Clean glowing cyan grid lines that pulse  
**Complexity:** Simple  
**Performance:** Excellent

### Hero.jsx
```jsx
import { FiChevronDown } from 'react-icons/fi';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-black relative overflow-hidden"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20 dark:opacity-30">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'gridPulse 4s ease-in-out infinite'
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Your hero content here */}
      </div>
    </section>
  );
};

export default Hero;
```

### index.css
```css
@keyframes gridPulse {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.6;
  }
}
```

---

## 2. Particle Network ⭐

**Style:** Floating dots connected by lines (neural network effect)  
**Complexity:** Medium  
**Performance:** Good  
**Theme:** Perfect for spatial data/tech

### Hero.jsx
```jsx
import { FiChevronDown } from 'react-icons/fi';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const canvasRef = useRef(null);
  
  const scrollToProjects = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;
    const connectionDistance = 150;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.fillStyle = 'rgba(0, 255, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity = (1 - distance / connectionDistance) * 0.3;
            ctx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-black relative overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-40 dark:opacity-50"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Your hero content here */}
      </div>
    </section>
  );
};

export default Hero;
```

**No CSS needed**

---

## 3. Topographic Lines

**Style:** Wavy contour lines like an elevation map  
**Complexity:** Medium  
**Performance:** Good  
**Theme:** Perfect for GIS/cartography portfolios

### Hero.jsx
```jsx
import { FiChevronDown } from 'react-icons/fi';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const canvasRef = useRef(null);
  
  const scrollToProjects = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let time = 0;

    function drawTopoLines() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const lineCount = 15;
      const spacing = canvas.height / lineCount;

      for (let i = 0; i < lineCount; i++) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0, 255, 255, ${0.15 + Math.sin(time + i * 0.3) * 0.1})`;
        ctx.lineWidth = 1.5;

        for (let x = 0; x <= canvas.width; x += 5) {
          const y = spacing * i + 
                    Math.sin((x * 0.01) + (time * 0.5) + (i * 0.5)) * 30 +
                    Math.sin((x * 0.005) + (time * 0.3)) * 20;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
      }

      time += 0.01;
      requestAnimationFrame(drawTopoLines);
    }

    drawTopoLines();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-black relative overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-30 dark:opacity-40"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Your hero content here */}
      </div>
    </section>
  );
};

export default Hero;
```

**No CSS needed**

---

## 4. Gradient Orbs

**Style:** Floating blurred gradient circles  
**Complexity:** Simple  
**Performance:** Excellent  
**Theme:** Modern, elegant, trendy

### Hero.jsx
```jsx
import { FiChevronDown } from 'react-icons/fi';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-black relative overflow-hidden"
    >
      {/* Gradient Orbs Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 dark:opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(0,255,255,0.8) 0%, rgba(0,255,255,0) 70%)',
            top: '10%',
            left: '10%',
            animation: 'float1 20s ease-in-out infinite'
          }}
        />
        <div 
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-20 dark:opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(0,229,229,0.6) 0%, rgba(0,229,229,0) 70%)',
            bottom: '10%',
            right: '10%',
            animation: 'float2 25s ease-in-out infinite'
          }}
        />
        <div 
          className="absolute w-80 h-80 rounded-full blur-3xl opacity-15 dark:opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(0,255,255,0.7) 0%, rgba(0,255,255,0) 70%)',
            top: '50%',
            right: '20%',
            animation: 'float3 18s ease-in-out infinite'
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Your hero content here */}
      </div>
    </section>
  );
};

export default Hero;
```

### index.css
```css
@keyframes float1 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -30px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

@keyframes float2 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(-40px, -20px) scale(1.15);
  }
  66% {
    transform: translate(30px, 30px) scale(0.85);
  }
}

@keyframes float3 {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-25px, 25px) scale(1.2);
  }
}
```

---

## 5. Scanline/CRT Effect

**Style:** Retro terminal/monitor horizontal lines  
**Complexity:** Simple  
**Performance:** Excellent  
**Theme:** Cyberpunk, retro computing

### Hero.jsx
```jsx
import { FiChevronDown } from 'react-icons/fi';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-black relative overflow-hidden"
    >
      {/* Scanline/CRT Effect Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-30 dark:opacity-40"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              rgba(0, 255, 255, 0.1),
              rgba(0, 255, 255, 0.1) 1px,
              transparent 1px,
              transparent 3px
            )`,
            animation: 'scanline 8s linear infinite'
          }}
        />
        <div 
          className="absolute inset-0 opacity-20 dark:opacity-30"
          style={{
            background: `
              linear-gradient(
                to bottom,
                transparent 0%,
                rgba(0, 255, 255, 0.3) 50%,
                transparent 100%
              )
            `,
            height: '150px',
            animation: 'crtScan 4s linear infinite'
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Your hero content here */}
      </div>
    </section>
  );
};

export default Hero;
```

### index.css
```css
@keyframes scanline {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(20px);
  }
}

@keyframes crtScan {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(100vh);
  }
}
```

---

## 6. Code Rain (Matrix Style) ⭐ CURRENTLY USING

**Style:** Falling characters like The Matrix  
**Complexity:** Medium  
**Performance:** Good  
**Theme:** Cyberpunk, hacker, data-focused

### Hero.jsx
```jsx
import { FiChevronDown } from 'react-icons/fi';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const canvasRef = useRef(null);
  
  const scrollToProjects = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // CHOOSE ONE CHARACTER SET:
    
    // GIS/Data Themed (CURRENT):
    const chars = '0123456789°NESW+-×÷[]{}|_<>,.·∙∆∇∑∫≈≠≤≥∞√πθλφψΩαβγδεζηθικλμνξοπρστυφχψω';
    
    // OR Hex:
    // const chars = '0123456789ABCDEF';
    
    // OR Classic Matrix (Japanese):
    // const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(0, 255, 255, 0.8)';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-black relative overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-40"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Your hero content here */}
      </div>
    </section>
  );
};

export default Hero;
```

**No CSS needed**

---

## Quick Swap Guide

To change effects:

1. Copy the entire `Hero.jsx` code from the effect you want
2. Paste it into `src/components/Hero.jsx`
3. Make sure to keep your hero content (name, title, buttons)
4. Copy any required CSS into `src/index.css`
5. Restart dev server: `pkill -f "vite" && npm run dev`

## Performance Notes

- **Canvas-based effects** (#2, #3, #6): Slightly more CPU intensive but very smooth
- **CSS-based effects** (#1, #4, #5): Super lightweight, best performance
- All effects are optimized and shouldn't impact page load

## Customization Tips

- **Opacity**: Adjust `opacity-X` classes to make effects more/less subtle
- **Colors**: Change `rgba(0, 255, 255, X)` to any color
- **Speed**: Modify animation durations (e.g., `20s` → `10s` for faster)
- **Density**: For canvas effects, change particle/line counts

---

Enjoy! 🎨✨
