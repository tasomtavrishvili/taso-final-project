import { Link } from 'react-router-dom';
import heroImg from '../assets/hero.avif';

function Home() {
  return (
    <section>
      <div className="hero">
        <div className="hero-text">
          <h1>ზრუნვა თქვენს სილამაზესა და კომფორტზე</h1>
          <p>
            ესთეტიკის ცენტრი „კესარია“ გთავაზობთ სახისა და სხეულის მოვლის
            სხვადასხვა პროცედურას. გაეცანით მომსახურებას და შეარჩიეთ
            თქვენთვის სასურველი პროცედურა.
          </p>
          <Link to="/contact" className="btn">ჩაწერა ვიზიტზე</Link>
        </div>
        <img src={heroImg} alt="სახის მოვლის პროცედურა ესთეტიკის ცენტრში" />
      </div>

      <div className="container">
        <div className="features">
          <div>
            <h3>ინდივიდუალური მიდგომა</h3>
            <p>მოვლის პროცედურის შერჩევისას მნიშვნელოვანია კანის ტიპისა და საჭიროებების გათვალისწინება.</p>
          </div>
          <div>
            <h3>კანის მოვლა</h3>
            <p>კანის მოვლისთვის მნიშვნელოვანია მისი ტიპის შესაბამისი საშუალებების შერჩევა.</p>
          </div>
          <div>
            <h3>ჰიგიენა</h3>
            <p>სისუფთავე და ჰიგიენის წესების დაცვა პროცედურების მნიშვნელოვანი ნაწილია.</p>
          </div>
        </div>

        <div className="popular">
          <h2>პოპულარული პროცედურები</h2>
          <ul>
            <li>
              <p>სახის ღრმა წმენდა</p>
              <span>40 ₾</span>
            </li>
            <li>
              <p>სახის ნიღაბი</p>
              <span>35 ₾</span>
            </li>
            <li>
              <p>ლაზერული ეპილაცია</p>
              <span>45 ₾</span>
            </li>
            <li>
              <p>სხეულის მასაჟი</p>
              <span>80 ₾</span>
            </li>
          </ul>
        </div>

        <div className="cta">
          <p>შეარჩიეთ თქვენთვის სასურველი პროცედურა და დაგვიკავშირდით.</p>
          <Link to="/contact" className="btn">ჩაწერა ვიზიტზე</Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
