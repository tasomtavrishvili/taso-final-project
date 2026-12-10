import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-links">
        <Link to="/" onClick={close}>მთავარი</Link>
        <Link to="/about" onClick={close}>ჩვენ შესახებ</Link>
        <Link to="/services" onClick={close}>მომსახურება</Link>
        <Link to="/contact" onClick={close}>კონტაქტი</Link>
      </div>
      <Link to="/contact" className="navbar-cta">ჩაწერა ვიზიტზე</Link>
      <button className="navbar-burger" onClick={() => setOpen(!open)} aria-label="მენიუ" aria-expanded={open}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      {open && (
        <div className="navbar-mobile">
          <Link to="/" onClick={close}>მთავარი</Link>
          <Link to="/about" onClick={close}>ჩვენ შესახებ</Link>
          <Link to="/services" onClick={close}>მომსახურება</Link>
          <Link to="/contact" onClick={close}>კონტაქტი</Link>
          <Link to="/contact" onClick={close}>ჩაწერა ვიზიტზე</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
