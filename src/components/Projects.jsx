import { useState, useRef, useEffect } from 'react';
import './Projects.css';

const originalProjects = [
  { id: 1, name: 'Mr. Abdul Wahab Residency', img: '/project1.jpg' },
  { id: 2, name: 'Mr. Joshua Residency',      img: '/project2.jpg' },
  { id: 3, name: 'Ms.Malini Residency',       img: '/project3.jpg' },
  { id: 4, name: 'Sam Raj\'s Residency',      img: '/project4.jpg' },
];

// Duplicate projects 7 times to create a virtually infinite buffer immune to fast swipes
const projects = [
  ...originalProjects.map(p => ({ ...p, loopId: `a-${p.id}` })),
  ...originalProjects.map(p => ({ ...p, loopId: `b-${p.id}` })),
  ...originalProjects.map(p => ({ ...p, loopId: `c-${p.id}` })),
  ...originalProjects.map(p => ({ ...p, loopId: `d-${p.id}` })),
  ...originalProjects.map(p => ({ ...p, loopId: `e-${p.id}` })),
  ...originalProjects.map(p => ({ ...p, loopId: `f-${p.id}` })),
  ...originalProjects.map(p => ({ ...p, loopId: `g-${p.id}` })),
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);
  const scrollRef = useRef(null);
  const activeIdRef = useRef(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const updateActiveCard = () => {
    if (!scrollRef.current) return;
    const slider = scrollRef.current;
    const sliderCenter = slider.scrollLeft + (slider.offsetWidth / 2);
    
    let closestElement = null;
    let minDiff = Infinity;
    
    const cards = slider.querySelectorAll('.project-card');
    cards.forEach(card => {
       const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
       const diff = Math.abs(cardCenter - sliderCenter);
       if (diff < minDiff) {
           minDiff = diff;
           closestElement = card;
       }
    });

    const newActiveId = closestElement ? closestElement.getAttribute('data-loopid') : null;
    activeIdRef.current = newActiveId;

    cards.forEach(card => {
       if (card.getAttribute('data-loopid') === newActiveId) {
           card.classList.add('project-card--active');
       } else {
           card.classList.remove('project-card--active');
       }
    });
  };

  useEffect(() => {
    if (!scrollRef.current) return;
    const slider = scrollRef.current;
    
    slider.style.scrollBehavior = 'auto';

    setTimeout(() => {
      // Jump to the middle segment (3rd out of 7) to start with a huge buffer on both sides
      slider.scrollLeft = (slider.scrollWidth / 7) * 3;
      updateActiveCard();
    }, 50);
  }, []);

  useEffect(() => {
    const handleWindowMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => window.removeEventListener('mouseup', handleWindowMouseUp);
  }, []);

  const handleMouseDown = (e) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    
    if (scrollRef.current && activeIdRef.current) {
       const slider = scrollRef.current;
       const targetCard = Array.from(slider.querySelectorAll('.project-card'))
           .find(card => card.getAttribute('data-loopid') === activeIdRef.current);
           
       if (targetCard) {
           const targetScroll = targetCard.offsetLeft - (slider.offsetWidth / 2) + (targetCard.offsetWidth / 2);
           slider.style.scrollBehavior = 'smooth';
           slider.scrollLeft = targetScroll;
       }
    }
  };

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });

    if (!isDragging || !scrollRef.current) return;
    e.preventDefault(); 
    
    const slider = scrollRef.current;
    slider.style.scrollBehavior = 'auto';

    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    
    let newPos = scrollLeft - walk;
    
    // Virtual infinite loop logic using 7 segments
    const segmentWidth = slider.scrollWidth / 7;

    // If scrolling dangerously close to the left (under 2 segments left)
    if (newPos <= segmentWidth * 2) {
      newPos += segmentWidth * 3; // Teleport 3 segments forward seamlessly
      setStartX(x);
      setScrollLeft(newPos);
    } 
    // If scrolling dangerously close to the right (over 5 segments left)
    else if (newPos >= segmentWidth * 5) {
      newPos -= segmentWidth * 3; // Teleport 3 segments backward seamlessly
      setStartX(x);
      setScrollLeft(newPos);
    }

    slider.scrollLeft = newPos;
    updateActiveCard();
  };

  const handleScrollNative = () => {
    if (isDragging || !scrollRef.current) return;
    
    // Provide looping during smooth snaps or touch pads implicitly without resetting X bounds safely
    const slider = scrollRef.current;
    const segmentWidth = slider.scrollWidth / 7;
    
    let needsJump = false;
    let jumpPos = slider.scrollLeft;

    if (slider.scrollLeft <= segmentWidth * 1.5) {
      needsJump = true;
      jumpPos += segmentWidth * 3;
    } else if (slider.scrollLeft >= segmentWidth * 5.5) {
      needsJump = true;
      jumpPos -= segmentWidth * 3;
    }
    
    if (needsJump) {
      // Instantly jump position without stopping the snap feel
      slider.style.scrollBehavior = 'auto';
      slider.scrollLeft = jumpPos;
      // Re-enable smooth instantly
      setTimeout(() => {
        if (slider) slider.style.scrollBehavior = 'smooth';
      }, 0);
    }
    
    updateActiveCard();
  };

  useEffect(() => {
    const handleWindowMouseUp = () => {
      if (isDragging) {
        handleMouseUp();
      }
    };
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => window.removeEventListener('mouseup', handleWindowMouseUp);
  }, [isDragging]);

  return (
    <section className="projects" id="projects">
      <div className="projects__inner">
        <h2 className="projects__heading">On Going Works</h2>
        
        <div 
          className="projects__slider-wrapper"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => { setIsHovering(false); if(isDragging) handleMouseUp(); }}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {isHovering && (
            <div 
              className={`drag-cursor ${isDragging ? 'drag-cursor--dragging' : ''}`}
              style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
            >
              Drag
            </div>
          )}

          <div 
            className={`projects__slider ${isDragging ? 'projects__slider--dragging' : ''}`}
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onScroll={handleScrollNative}
          >
            {projects.map((p) => (
              <div
                key={p.loopId}
                data-loopid={p.loopId}
                className={`project-card ${hovered === p.loopId ? 'project-card--hovered' : ''} ${activeIdRef.current === p.loopId ? 'project-card--active' : ''}`}
                onMouseEnter={() => setHovered(p.loopId)}
                onMouseLeave={() => setHovered(null)}
              >
                <img src={p.img} alt={p.name} className="project-card__img" draggable="false" />
                <div className="project-card__overlay">
                  {hovered === p.loopId && (
                    <span className="project-card__view">View Project</span>
                  )}
                </div>
                <div className="project-card__label">
                  <span>{p.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
