import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';
import facialImg from '../assets/facial.avif';
import laserImg from '../assets/laser.avif';
import faceMassageImg from '../assets/face-massage.avif';
import faceMaskImg from '../assets/face-mask.avif';
import skinTreatmentImg from '../assets/skin-treatment.avif';
import bodyMassageImg from '../assets/body-massage.avif';

const services = [
  {
    image: facialImg,
    alt: 'სახის წმენდის პროცედურა',
    title: 'სახის ღრმა წმენდა',
    text: 'სახის კანის გაწმენდა ზედმეტი ცხიმისა და დაგროვილი მინარევებისგან. 60 წუთი.',
    price: '40 ₾',
  },
  {
    image: laserImg,
    alt: 'ლაზერული ეპილაციის პროცედურა',
    title: 'ლაზერული ეპილაცია',
    text: 'არასასურველი თმის მოცილება ლაზერული ტექნოლოგიით. 45 წუთი.',
    price: '45 ₾',
  },
  {
    image: faceMassageImg,
    alt: 'სახის მასაჟის პროცედურა',
    title: 'სახის მასაჟი',
    text: 'სახის კუნთების მოდუნებისა და კანის მოვლის პროცედურა. 40 წუთი.',
    price: '35 ₾',
  },
  {
    image: faceMaskImg,
    alt: 'სახის ნიღბის დატანა',
    title: 'სახის ნიღაბი',
    text: 'კანის მოვლა და დატენიანება მისი ტიპის შესაბამისი ნიღბით. 45 წუთი.',
    price: '35 ₾',
  },
  {
    image: skinTreatmentImg,
    alt: 'აპარატული კოსმეტოლოგიის პროცედურა',
    title: 'აპარატული კოსმეტოლოგია',
    text: 'სახის კანის მოვლა კოსმეტოლოგიური აპარატების გამოყენებით. 60 წუთი.',
    price: '80 ₾',
  },
  {
    image: bodyMassageImg,
    alt: 'სხეულის მასაჟის პროცედურა',
    title: 'სხეულის მასაჟი',
    text: 'სხეულის მასაჟი მოდუნებისა და დასვენებისთვის. 60 წუთი.',
    price: '80 ₾',
  },
];

function Services() {
  return (
    <section>
      <div className="page-title">
        <h1>მომსახურება</h1>
        <p>
          გაეცანით სახისა და სხეულის მოვლის პროცედურებს, მათ ფასებსა და
          ხანგრძლივობას.
        </p>
      </div>

      <div className="container">
        <div className="cards">
          {services.map((item) => (
            <Card
              key={item.title}
              image={item.image}
              alt={item.alt}
              title={item.title}
              text={item.text}
              price={item.price}
            />
          ))}
        </div>

        <div className="cta">
          <p>აირჩიეთ სასურველი პროცედურა და გადადით ჩაწერის ფორმაზე.</p>
          <Link to="/contact" className="btn">ჩაწერა ვიზიტზე</Link>
        </div>
      </div>
    </section>
  );
}

export default Services;
