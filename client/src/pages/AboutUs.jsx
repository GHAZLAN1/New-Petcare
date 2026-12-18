
import { Target, Eye } from "lucide-react";

export default function AboutUs() {
  return (
    <section className="about-page">
      <div className="about-header">
        <h1>About Us</h1>
        <p>
          Supporting pet owners across Oman with care, knowledge, and connection.
        </p>
      </div>

      <section className="about-who">
        <h2>Who We Are?</h2>

        <div className="about-description">
          <p>
            PetCare is a pet-care platform designed to support pet owners
            across Oman by making pet care simpler. We bring together useful
            pet-care information, nearby veterinary clinic and shops locations,
            and a Lost &amp; Found service to help pets receive proper care
            and reconnect with their families.
          </p>
        </div>
      </section>

      <div className="about-values">
        <div className="about-value-card">
          <Target size={34} strokeWidth={2.5} />
          <h3>Mission</h3>
          <p>
            Make pet care accessible and support pet owners.
          </p>
        </div>

        <div className="about-value-card">
          <Eye size={34} strokeWidth={2.5} />
          <h3>Vision</h3>
          <p>
            Build a caring pet-owner community in Oman.
          </p>
        </div>
      </div>
    </section>
  );
}
