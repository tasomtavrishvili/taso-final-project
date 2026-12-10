import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          <span className="brand-name">კესარია</span>
          <span className="brand-description">ესთეტიკის ცენტრი</span>
        </Link>
        <div className="header-info">
          <span>+995 555 01 02 03</span>
          <span>ორშაბათი–შაბათი, 10:00–20:00</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
