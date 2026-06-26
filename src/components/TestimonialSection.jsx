import "./TestimonialSection.css";

function TestimonialSection() {
  return (
    <section className="testimonials">
      <h2>What Our Students Say</h2>

      <div className="testimonial-container">
        <div className="testimonial-card">
          <h3>Ankita Kushwaha</h3>
          <p>
            "SkillPath helped me understand React in a very simple and practical
            way."
          </p>
        </div>

        <div className="testimonial-card">
          <h3>Ruchika Chandan</h3>
          <p>
            "The projects and lessons made learning web development enjoyable."
          </p>
        </div>

        <div className="testimonial-card">
          <h3>Nancy Varma</h3>
          <p>
            "I built my first React website with the help of SkillPath."
          </p>
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;