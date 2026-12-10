import { useState } from 'react';

const serviceOptions = [
  'სახის ღრმა წმენდა',
  'ლაზერული ეპილაცია',
  'სახის მასაჟი',
  'სახის ნიღაბი',
  'აპარატული კოსმეტოლოგია',
  'სხეულის მასაჟი',
];

function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const checkPhone = (value) => {
    let digits = 0;
    for (let char of value) {
      if (char >= '0' && char <= '9') {
        digits++;
      } else if (char !== '+' && char !== '-' && char !== ' ') {
        return false;
      }
    }
    return digits >= 7 && digits <= 15;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (name.trim().length < 2) {
      newErrors.name = 'მიუთითეთ სახელი (მინიმუმ 2 სიმბოლო).';
    }
    if (!checkPhone(phone)) {
      newErrors.phone = 'მიუთითეთ ტელეფონის ნომერი სწორ ფორმატში.';
    }
    if (service === '') {
      newErrors.service = 'აირჩიეთ პროცედურა.';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSent(true);
    }
  };

  return (
    <section>
      <div className="container">
        <div className="contact">
          <div className="contact-info">
            <h1>კონტაქტი</h1>
            <p>სამუშაო საათები: ორშაბათი–შაბათი, 10:00–20:00</p>
            <p>კვირა: დასვენება</p>
            <p>ტელეფონი: +995 555 01 02 03</p>
            <p>ელფოსტა: aestheticskesaria@gmail.com</p>
            <p>მისამართი: თბილისი, საბურთალო, პეკინის გამზირი</p>
          </div>

          <div className="contact-form">
            <h2>ჩაწერა ვიზიტზე</h2>
            <p className="form-note">
              ეს ფორმა სადემონსტრაციოა — მონაცემები რეალურად არ იგზავნება.
            </p>
            {sent ? (
              <p className="form-success">
                მადლობა, {name}! ფორმა წარმატებით შეავსეთ.
                მონაცემები რეალურად არ იგზავნება.
              </p>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="name">სახელი</label>
                  <input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="მაგალითად: ნინო"
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>
                <div className="form-field">
                  <label htmlFor="phone">ტელეფონი</label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+995 5XX XX XX XX"
                  />
                  {errors.phone && <p className="form-error">{errors.phone}</p>}
                </div>
                <div className="form-field">
                  <label htmlFor="service">პროცედურა</label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="">აირჩიეთ</option>
                    {serviceOptions.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                  {errors.service && <p className="form-error">{errors.service}</p>}
                </div>
                <button type="submit" className="btn">გაგზავნა</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
