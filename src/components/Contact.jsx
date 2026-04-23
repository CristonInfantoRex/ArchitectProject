import './Contact.css';

export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact__inner">
        <h2 className="contact__heading">Contact</h2>
        <p className="contact__item">
          Email:{' '}
          <a href="mailto:arhalinstanly@gmail.com" className="contact__link">
            arhalinstanly@gmail.com
          </a>
        </p>
        <p className="contact__item">
          Phone:{' '}
          <a href="tel:9994594865" className="contact__link">
            9994594865
          </a>
        </p>
        <p className="contact__copy">
          © {new Date().getFullYear()} YourArchitect Design Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
