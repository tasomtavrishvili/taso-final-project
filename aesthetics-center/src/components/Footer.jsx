import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-col">
        <p className="footer-logo">ესთეტიკის ცენტრი „კესარია“</p>
        <p>სახისა და სხეულის მოვლის პროცედურები თქვენი სილამაზისა და კომფორტისთვის.</p>
      </div>
      <div className="footer-col">
        <p className="footer-heading">ნავიგაცია</p>
        <Link to="/">მთავარი</Link>
        <Link to="/about">ჩვენ შესახებ</Link>
        <Link to="/services">მომსახურება</Link>
        <Link to="/contact">კონტაქტი</Link>
      </div>
      <div className="footer-col">
        <p className="footer-heading">კონტაქტი</p>
        <p>+995 555 01 02 03</p>
        <p>aestheticskesaria@gmail.com</p>
        <p>თბილისი, საბურთალო, პეკინის გამზირი</p>
        <p>ორშაბათი–შაბათი, 10:00–20:00</p>
      </div>
      <p className="footer-note">© 2026 ესთეტიკის ცენტრი „კესარია“</p>
    </footer>
  );
}

export default Footer;
