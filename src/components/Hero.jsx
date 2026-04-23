import './Hero.css';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero__image-wrap">
        <img src="/hero.png" alt="Modern architectural building" className="hero__bg" />
        <div className="hero__overlay" />
        <div className="hero__content">
          <h1 className="hero__headline">Build your dream with us!</h1>
          <button className="hero__cta" onClick={() => scrollTo('projects')}>
            Explore Projects
          </button>
        </div>
      </div>
    </section>
  );
}
