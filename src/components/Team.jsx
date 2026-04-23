import { useState, useRef, useEffect } from 'react';
import './Team.css';

const team = [
  { name: 'Halin Stanly',        role: 'Architect',        img: '/Halin.jpeg' },
  { name: 'Aswin Sijo',          role: 'Architect',        img: '/Sijo.jpeg' },
  { name: 'Akshaya',             role: 'Architect',        img: '/Akshaya.jpeg' },
  { name: 'Jayan Belist',        role: 'Civil Engineer',   img: '/Jayan.jpeg' },
  { name: 'Akshara',             role: 'HR',               img: '/Akshara.jpeg' },
  { name: 'Abinev',              role: 'Project Manager',  img: '/Abinev.jpeg' },
];

export default function Team() {
  const sliderRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    
    setShowLeft(scrollLeft > 2);
    // Allow a small 2px threshold due to browser sub-pixel rounding
    setShowRight(scrollLeft + clientWidth < scrollWidth - 2);
  };

  useEffect(() => {
    // Check initial mounted layout
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, []);

  const slide = (direction) => {
    if (!sliderRef.current) return;
    // Calculate one exact card width + gap layout step dynamically
    const card = sliderRef.current.querySelector('.team-card');
    if (!card) return;
    
    const amount = card.offsetWidth + 19; // 19px is roughly 1.2rem gap
    sliderRef.current.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  return (
    <section className="team" id="team">
      <div className="team__inner">
        <h2 className="team__heading">Our Team</h2>
        <div className="team__grid-wrapper">
          
          {showLeft && (
            <button className="team__arrow team__arrow--left" onClick={() => slide(-1)}>
              &#10094;
            </button>
          )}

          <div className="team__grid" ref={sliderRef} onScroll={handleScroll}>
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-card__img-wrap">
                  <img src={member.img} alt={member.name} className="team-card__img" draggable="false" />
                </div>
                <div className="team-card__info">
                  <span className="team-card__name">{member.name}</span>
                  <span className="team-card__role">{member.role}</span>
                </div>
              </div>
            ))}
          </div>

          {showRight && (
            <button className="team__arrow team__arrow--right" onClick={() => slide(1)}>
              &#10095;
            </button>
          )}

        </div>
      </div>
    </section>
  );
}
