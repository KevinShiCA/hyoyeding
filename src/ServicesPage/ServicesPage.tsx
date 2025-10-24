import weddingMorning1Image from "../assets/services/wedding-morning-1.webp";
import weddingMorning2Image from "../assets/services/wedding-morning-2.webp";
import weddingMorning3Image from "../assets/services/wedding-morning-3.webp";
import weddingMorning4Image from "../assets/services/wedding-morning-4.webp";
import weddingDay1Image from "../assets/services/wedding-day-1.webp";
import weddingDay2Image from "../assets/services/wedding-day-2.webp";
import "./ServicesPage.css";

export function ServicesPage() {
  return (
    <div className="services-page">
      <header className="services-header">
        <h1>Beauty Services</h1>
        <p className="services-intro">
          Wedding and event styling packages designed to have you feeling and
          looking your absolute best.
        </p>
      </header>

      <section className="service-section">
        <h2>Wedding Morning</h2>
        <div className="services-group-wrapper">
          <ul>
            <li>
              <span>
                <strong>Bride Hair, Makeup, and Body Glow</strong> — $500 (2.5
                hrs)
              </span>

              <p className="service-note">
                A complete bridal transformation, professionally crafted to
                achieve your exact dream wedding look!
              </p>

              <p className="service-note">
                Complimentary accessories, up-do wig &amp; veil rental included.
                <br />
                Does not include Hollywood Wave extensions.
              </p>
            </li>

            <li>
              <strong>Groom Hair and Makeup</strong> — $150
              <p className="service-note">
                A refined and natural look designed to enhance features, even
                skin tone, and ensure a confident, camera-ready finish.
              </p>
            </li>
            <li>
              <strong>Bridesmaid Hair &amp; Makeup</strong> — $250
              <p className="service-note">
                Cohesive yet individualized looks for your bridal party: fresh,
                polished, and perfectly aligned with your wedding’s color story.
              </p>
            </li>

            <li>
              <span>
                <strong>Mother’s Hair &amp; Makeup</strong> — $250
                <p className="service-note">
                  Timeless, elegant beauty for mothers of the bride and groom.
                  Soft tones and flattering volume to celebrate their natural
                  grace.
                </p>
              </span>

              <p className="service-note">
                Complimentary accessories &amp; wig rental included.
              </p>
            </li>

            <li>
              <strong>Father’s Hair &amp; Makeup</strong> — $100
              <p className="service-note">
                Subtle complexion refinement and light hair styling to ensure a
                polished and photo-ready appearance.
              </p>
            </li>
          </ul>

          <div className="services-images">
            <div className="services-image-pair">
              <img src={weddingMorning1Image} />
              <img src={weddingMorning2Image} />
            </div>

            <div className="services-image-pair">
              <img src={weddingMorning4Image} className="wedding-morning-4" />
              <img src={weddingMorning3Image} className="wedding-morning-3" />
            </div>
          </div>
        </div>
      </section>

      <section className="service-section">
        <h2>Wedding Day</h2>

        <div className="services-group-wrapper">
          <ul>
            <li>
              <span>
                <strong>On-Site Look Change &amp; Unlimited Touch-Up</strong> —
                $100/hr
              </span>

              <p className="service-note">
                Stay flawless through every moment with expert touch-ups and
                look transitions from ceremony to reception.
              </p>

              <p className="service-note">
                Can be up to 4 additional hours after your main session.
              </p>
            </li>

            <li>
              <span>
                <strong>Pop-In Touch-Up</strong> — $150
              </span>

              <p className="service-note">
                A one-hour visit for brides with a break between daytime
                ceremony and evening reception.
              </p>

              <p className="service-note">
                Available for in-Calgary travel only.
              </p>
            </li>
          </ul>
          <div className="services-images">
            <div className="services-image-pair">
              <img src={weddingDay2Image} />
              <img src={weddingDay1Image} />
            </div>
          </div>
        </div>
      </section>

      <section className="service-section">
        <h2>Pre-Wedding</h2>
        <ul>
          <li>
            <strong>Bride Hair &amp; Makeup Trial</strong> — $350 (2 hrs)
            <p className="service-note">
              Trial sessions allow you to experiment with various hair and
              makeup styles together with Hyoye. Discover your dream wedding
              look!
            </p>
            <p className="service-note">
              Please note, the trial look is not the full wedding-day style with
              all the finishing touches.
            </p>
          </li>

          <li>
            <strong>Bride &amp; Groom Hair &amp; Makeup Package</strong> — $350
            <p className="service-note">
              Perfect for everything from engagement photoshoots to rehearsal
              dinners, look your best before your big day!
            </p>
          </li>
        </ul>
      </section>

      <section className="service-section">
        <h2>Special Occasion Glam</h2>
        <p className="service-note">(Birthday · Anniversary · Prom · Party)</p>
        <ul>
          <li>
            <strong>Hair &amp; Makeup Package</strong> — $200
            <p className="service-note">
              A full transformation tailored to your event that lasts no matter
              how long the night!
            </p>
          </li>
          <li>
            <strong>Makeup Only</strong> — $150
            <p className="service-note">
              A complete makeup experience tailored to your ideal look.
            </p>
          </li>
          <li>
            <strong>Hair Styling Only</strong> — $100
            <p className="service-note">
              Soft waves, elegant updos, or sleek modern styles crafted to
              complement your outfit and occasion.
            </p>
            <p className="service-note">
              Additional fees may apply for hair extensions.
            </p>
          </li>
        </ul>
      </section>

      <section className="service-section">
        <h2>Additional Fees and Info</h2>

        <h3>Travel Fee</h3>
        <ul className="fees-list">
          <li>Within Calgary — $50</li>
          <li>Outside Calgary — $1/km (round trip)</li>
        </ul>

        <h3>Odd Hours Fee</h3>
        <ul className="fees-list">
          <li>Before 5:00am — $100</li>
          <li>Between 5:00am—7:00am or 10:00pm–12:00am — $50</li>
        </ul>

        <h3>Refund Policy</h3>
        <ul className="fees-list">
          <li>
            Full refund for cancellations made more than 90 days before the day
            of the wedding or event.
          </li>
          <li>No refunds within 90 days of the wedding or event.</li>
        </ul>
      </section>
    </div>
  );
}
