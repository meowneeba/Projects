import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './HowItWorks.css'

export default function HowItWorks() {
  const step1ImgsRef = useRef([])
  const iconsRef = useRef([])
  const sliderRef = useRef(null)
  const step4ImagesRef = useRef([])

  useEffect(() => {
    // Step 1: Show grid images one by one
    step1ImgsRef.current.forEach((img, i) => {
      if (img) {
        setTimeout(() => {
          img.classList.add('hw-show');
        }, i * 400);
      }
    });

    // Step 2: Staggered icons appear on scroll
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('hw-show');
          }, i * 300);
        }
      });
    }, { threshold: 0.2 });

    iconsRef.current.forEach(icon => {
      if (icon) observer.observe(icon);
    });

    // Step 3: Auto image slider
    let index = 0;
    const sliderInterval = setInterval(() => {
      if (sliderRef.current) {
        index = (index + 1) % 3; // 3 slides
        sliderRef.current.style.transform = `translateX(-${index * 100}%)`;
      }
    }, 2500);

    // Step 4: Simple fade transition
    let step4Index = 0;
    const step4Interval = setInterval(() => {
      step4ImagesRef.current.forEach((img, i) => {
        if (img) {
          img.style.opacity = i === step4Index ? '1' : '0';
        }
      });
      step4Index = (step4Index + 1) % step4ImagesRef.current.length;
    }, 3000);

    return () => {
      clearInterval(sliderInterval);
      clearInterval(step4Interval);
    };
  }, []);

  return (
    <div className="hw-how-it-works-page">
      <div className="hw-container">
        
        {/* Step 1 */}
        <section className="hw-step hw-step1">
          <div className="hw-left hw-step1-images hw-image-grid">
            <img 
              ref={el => step1ImgsRef.current[0] = el}
              src="/steps/step 1.png" 
              alt="Img1" 
            />
            <img 
              ref={el => step1ImgsRef.current[1] = el}
              src="/steps/step 1 (2).png" 
              alt="Img2" 
            />
            <img 
              ref={el => step1ImgsRef.current[2] = el}
              src="/rooms imgs/dinning  (1).jpg" 
              alt="Img3" 
            />
            <img 
              ref={el => step1ImgsRef.current[3] = el}
              src="/rooms imgs/kitchen side (1).jpg" 
              alt="Img4" 
            />
          </div>
          <div className="hw-right">
            <h4>STEP 1: Login to Start Designing</h4>
            <p>Create your account to begin transforming your space with our 3D design website.</p>
          </div>
        </section>

        {/* Step 2 */}
        <section className="hw-step hw-step2">
          <div className="hw-left">
            <h4>STEP 2: Select Room Type</h4>
            <p>Choose the type of room you want to decorate</p>
          </div>
          <div className="hw-right hw-staggered-icons">
            <img 
              ref={el => iconsRef.current[0] = el}
              src="/steps/step 2.png" 
              alt="Icon 1" 
            />
            <img 
              ref={el => iconsRef.current[1] = el}
              src="/rooms imgs/sofa-lamp-icons (1).png" 
              alt="Icon 2" 
            />
            <img 
              ref={el => iconsRef.current[2] = el}
              src="/rooms imgs/sofa-lamp-icons (2).png" 
              alt="Icon 3" 
            />
          </div>
        </section>

        {/* Step 3 */}
        <section className="hw-step hw-step3">
          <div className="hw-left">
            <div className="hw-slider-wrapper">
              <div className="hw-slider" ref={sliderRef}>
                <img src="/steps/step 3 (1).png" alt="Slide 1" />
                <img src="/steps/step 3 (2).png" alt="Slide 2" />
                <img src="/steps/step 3 (3).png" alt="Slide 3" />
              </div>
            </div>
          </div>
          <div className="hw-right">
            <h4>STEP 3: Pick a Design Theme</h4>
            <p>Browse and select a design theme that matches your personal style.</p>
          </div>
        </section>

        {/* Step 4 */}
        <section className="hw-step hw-step4">
          <div className="hw-left">
            <h4>STEP 4: Customize Furniture and Color Scheme</h4>
            <p>Select furniture pieces and your favorite color palette to personalize your room.</p>
          </div>
          <div className="hw-right hw-fixed-images">
            <img 
              ref={el => step4ImagesRef.current[0] = el}
              src="/steps/step 4.png" 
              alt="Slide 1" 
            />
            <img 
              ref={el => step4ImagesRef.current[1] = el}
              src="/steps/step 4 (1).png" 
              alt="slide 2" 
            />
          </div>
        </section>

        {/* Step 5 */}
        <section className="hw-step hw-step5">
          <div className="hw-left">
            <img src="/steps/step 5.png" alt="Final Outcome" />
          </div>
          <div className="hw-right">
            <h4>STEP 5: View Your 3D Room Design</h4>
            <p>Get a realistic 3D view of your room with AI feedback and optional real-image comparison.</p>
          </div>
        </section>
      </div>
    </div>
  )
} 