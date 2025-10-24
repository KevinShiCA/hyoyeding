import Carousel from "../components/Carousel";
import heroImage from "../assets/hero.webp";
import gettingReady1Image from "../assets/getting-ready-1.webp";
import gettingReady2Image from "../assets/getting-ready-2.webp";
import gettingReady3Image from "../assets/getting-ready-3.webp";
import gettingReady6Image from "../assets/getting-ready-6.webp";
import anaTestimonial1Image from "../assets/ana-testimonial/ana-1.webp";
import anaTestimonial2Image from "../assets/ana-testimonial/ana-2.webp";
import anaTestimonial3Image from "../assets/ana-testimonial/ana-3.webp";
import anaTestimonial4Image from "../assets/ana-testimonial/ana-4.webp";
import anaTestimonial5Image from "../assets/ana-testimonial/ana-5.webp";
import anaTestimonial6Image from "../assets/ana-testimonial/ana-6.webp";
import occasion1Image from "../assets/occasion-1.webp";
import occasion3Image from "../assets/occasion-3.webp";
import chloeTestimonial1Image from "../assets/chloe-testimonial/chloe-1.webp";
import chloeTestimonial2Image from "../assets/chloe-testimonial/chloe-2.webp";
import chloeTestimonial3Image from "../assets/chloe-testimonial/chloe-3.webp";
import "./Testimonial.css";
import "./HomePage.css";
import { ArrowRightIcon, QuoteIcon } from "lucide-react";
import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <div>
      <div className="hero">
        <img className="hero-img" src={heroImage} />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>
            One stop beauty
            <br />
            For your special day
          </h1>

          <Link to="/booking" className="cta hero-img-cta">
            Book now for 2026
          </Link>
        </div>
      </div>

      <section className="section section1">
        <div className="section-content-image-pair">
          <div className="section-content">
            <h1 className="section-title">
              Your dream look
              <br />
              Perfected
            </h1>

            <p className="section-paragraph">
              Based in Calgary, HyoYe Im specializes in creating timeless,
              luxurious bridal beauty. From intimate gatherings to grand
              celebrations, she travels across Alberta and B.C., bringing
              elegance and artistry to every wedding. With years of experience
              and a dedication to every detail, Hyoye ensures you feel radiant,
              confident, and effortlessly beautiful on your special day.
            </p>
          </div>

          <div className="section-content-image-wrapper">
            <img className="section-content-image" src={gettingReady1Image} />
            <img className="section-content-image" src={gettingReady3Image} />
          </div>
        </div>
      </section>

      <section className="section section2">
        <div className="section-content-image-pair">
          <div className="section-content-image-wrapper">
            <img className="section-content-image" src={gettingReady2Image} />
            <img
              className="section-content-image section-content-image-6"
              src={gettingReady6Image}
            />
          </div>

          <div className="section-content">
            <h1 className="section-title">
              Every detail crafted
              <br />
              Just for You
            </h1>

            <p className="section-paragraph">
              With a Bachelor’s in Total Beauty (Korea) and a Makeup Diploma
              from Christian Chauveau (France), HyoYe brings over a decade of
              experience in TV, film, theatre, and bridal styling. She creates
              head-to-toe bridal beauty tailored to your special day. From
              radiant makeup, elegant hairstyling, flawless nails, and
              meticulous skin prep, she ensures you’ll look and feel your
              absolute best from morning prep to the final “I do.”
            </p>
          </div>
        </div>
      </section>

      <section className="section section3">
        <div className="testimonial-wrapper">
          <div className="testimonial-content">
            <h1 className="testimonial-title">Testimonial</h1>
            <h2 className="testimonial-bride">Ana — August 2025, Banff</h2>
            <div className="testimonial-paragraph-wrapper">
              <div className="testimonial-quote-wrapper">
                <QuoteIcon size={40} />
              </div>

              <div>
                <p className="testimonial-paragraph">
                  I don’t even know where to begin with how amazing Hyoye was.
                  She drove all the way to Banff for our 6am start and somehow
                  still brought such calm, positive energy to the morning.
                </p>
                <p className="testimonial-paragraph">
                  Hyoye did my bridal hair and makeup, my husband’s grooming,
                  and the hair and makeup for half of our bridal party. Everyone
                  looked absolutely stunning!! She took the time to listen to
                  what each of us wanted, creating looks that felt cohesive yet
                  perfectly personal. My makeup lasted through tears, hugs, and
                  dancing all night, and my hair stayed flawless even in the
                  mountain breeze.
                </p>
                <p className="testimonial-paragraph">
                  Thank you, Hyoye, for making my wedding day so perfect. I felt
                  like the best version of myself. Any bride would be lucky to
                  have you as their hair and makeup artist!
                </p>
              </div>
            </div>
            <div className="cta-group">
              <button className="cta cta-with-icon">
                <span>More testimonials</span> <ArrowRightIcon />
              </button>

              <Link to="/booking" className="cta cta-secondary">
                Book with Hyoye
              </Link>
            </div>
          </div>
          <div className="testimonial-image">
            <Carousel
              images={[
                anaTestimonial1Image,
                anaTestimonial2Image,
                anaTestimonial3Image,
                anaTestimonial4Image,
                anaTestimonial5Image,
                anaTestimonial6Image,
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section section4">
        <div className="section-content-image-pair">
          <div className="section-content-image-wrapper">
            <img className="section-content-image" src={occasion1Image} />
            <img
              className="section-content-image occasion-3-image"
              src={occasion3Image}
            />
          </div>

          <div className="section-content">
            <h1 className="section-title">Beauty for any occasion</h1>

            <p className="section-paragraph">
              From your wedding day to any special occasion, Hyoye offers a full
              spectrum of hair and makeup services designed to make you feel
              radiant and confident. Whether it’s a flawless bridal look,
              elegant styles for your bridal party, touch-ups throughout the
              day, or personalized beauty for events, photoshoots, or nights
              out, every detail is tailored to you.
            </p>

            <p className="section-paragraph">
              Explore trial sessions, pre-wedding packages, and customizable
              add-ons that help you experiment, refresh, and shine. Because
              every moment deserves to look as beautiful as you feel.
            </p>
            <div className="cta-group">
              <Link to="/services" className="cta cta-with-icon">
                <span>Explore services</span> <ArrowRightIcon />
              </Link>

              <Link to="/booking" className="cta cta-secondary">
                Book with Hyoye
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section3">
        <div className="testimonial-wrapper">
          <div className="testimonial-content">
            <h1 className="testimonial-title">Testimonial</h1>
            <h2 className="testimonial-bride">Chloe — Date 2025, Location</h2>
            <div className="testimonial-paragraph-wrapper">
              <div className="testimonial-quote-wrapper">
                <QuoteIcon size={40} />
              </div>

              <div>
                <p className="testimonial-paragraph">
                  Hyoye was truly one of the best parts of our wedding day! She
                  did the hair and makeup for myself (the bride), my mom, and my
                  mother in law — and we all received so many gracious
                  compliments. People were genuinely in awe of how naturally
                  beautiful and radiant she made us look. She has a true gift
                  for enhancing your features while still making you feel like
                  you — just the best version of yourself!
                </p>
                <p className="testimonial-paragraph">
                  Beyond her incredible talent, Hyoye has such a calming and
                  supportive presence. Wedding mornings can be stressful and
                  emotional, but she honestly felt like my one-day therapist
                  too. She knew exactly how to keep the energy relaxed,
                  positive, and fun.
                </p>
                <p className="testimonial-paragraph">
                  If you’re looking for someone who’s not only insanely talented
                  but also kind, professional, and just a joy to be around —
                  Hyoye is your girl. Can’t recommend her enough!!! 💕
                </p>
              </div>
            </div>
            <div className="cta-group">
              <button className="cta cta-with-icon">
                <span>More testimonials</span> <ArrowRightIcon />
              </button>

              <Link to="/booking" className="cta cta-secondary">
                Book with Hyoye
              </Link>
            </div>
          </div>
          <div className="testimonial-image testimonial-image-horizontal">
            <Carousel
              images={[
                chloeTestimonial1Image,
                chloeTestimonial2Image,
                chloeTestimonial3Image,
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
