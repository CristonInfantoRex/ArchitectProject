import './Services.css';

const services = [
  {
    title: 'Architectural Design',
    desc: 'Crafting timeless structures with innovative design excellence',
  },
  {
    title: 'Interior Design',
    desc: 'Creating beautiful, functional, and personalized interior spaces.',
  },
  {
    title: 'Residential & Commercial Projects',
    desc: 'Designing exceptional homes and inspiring commercial environments.',
  },
  {
    title: '3D Visualization & Architectural Rendering',
    desc: 'Transforming ideas into intelligent and efficient spatial solutions.',
  },
  {
    title: 'Space Planning & Concept Development',
    desc: 'Strategic site planning and expert design guidance from concept to completion.',
  },
  {
    title: 'Site Planning & Design Consultation',
    desc: 'Design decisions that stay relevant over time.',
  },
  {
    title: 'Landscape Design & Outdoor Spaces',
    desc: 'Designing Landscapes with Balance, Function, and Form.',
  },
];

const CheckIcon = () => (
  <svg className="service__check" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#c07d43" />
    <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Services() {
  return (
    <section className="services" id="purpose">
      <div className="services__inner">
        {/* Left card */}
        <div className="services__card">
          <h2 className="services__title">What we do</h2>
          <p className="services__intro">
            We create spaces that reflect personality, improve everyday life, and express
            intentional design language. Every project starts with understanding the people
            who live in it.
          </p>
          <ul className="services__list">
            {services.map((s) => (
              <li key={s.title} className="service__item">
                <CheckIcon />
                <div>
                  <span className="service__name">{s.title}</span>
                  <span className="service__desc">{s.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right image */}
        <div className="services__image-wrap">
          <img src="/services.png" alt="Modern interior architecture" className="services__img" />
        </div>
      </div>
    </section>
  );
}
