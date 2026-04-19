import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="est">Compassionate Care, Every Day</div>
        <h1>Your health, connected.</h1>
        <p className="lead">
          Schedule appointments, message your care team, refill prescriptions, and review your records — all in one secure place. Trusted by over a million patients.
        </p>
        <div className="hero-actions">
          <Link href="/login" className="btn-primary">Sign in to MyChart</Link>
          <Link href="/search" className="btn-ghost">Find a Provider</Link>
        </div>
      </section>

      <section className="stats">
                <div className="stat"><strong>42</strong><span>Hospitals</span></div>
        <div className="stat"><strong>18K</strong><span>Physicians</span></div>
        <div className="stat"><strong>1.2M</strong><span>Active patients</span></div>
        <div className="stat"><strong>50</strong><span>Years of care</span></div>
      </section>

      <div className="section-title">
        <h2>Care Designed Around You</h2>
        <div className="divider" />
        <p>Connected services across primary, specialty, and emergency care.</p>
      </div>

      <section className="features">
                <div className="feature">
          <div className="icon">P</div>
          <h3>Primary Care</h3>
          <p>Same-day and next-day appointments with family medicine and internal medicine physicians.</p>
        </div>
        <div className="feature">
          <div className="icon">S</div>
          <h3>Specialty Care</h3>
          <p>Cardiology, oncology, orthopedics, and 40+ other specialties across our network.</p>
        </div>
        <div className="feature">
          <div className="icon">E</div>
          <h3>Emergency & Urgent</h3>
          <p>Level I trauma centers and 24-hour urgent care clinics in every market we serve.</p>
        </div>
        <div className="feature">
          <div className="icon">T</div>
          <h3>Telehealth</h3>
          <p>Video visits seven days a week with physicians, therapists, and specialists.</p>
        </div>
      </section>

      <div className="section-title">
        <h2>Patient Stories</h2>
        <div className="divider" />
      </div>

      <section>
                <div className="testimonial">"My surgeon and her team were extraordinary. Vitality made a very hard year easier than I thought possible."<cite>Patient, oncology</cite></div>
        <div className="testimonial">"I love that I can message my PCP directly and usually hear back the same day. That's the future of primary care."<cite>MyChart member, 6 years</cite></div>
      </section>
    </>
  );
}
