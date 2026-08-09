import { useInView } from "react-intersection-observer";
import Counter from "./Counter";
import "../Stats.css";

function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  return (
    <section className="stats" ref={ref}>
      <div className="stats-container">

        <div className="stat-card">
          <h2>{inView ? <Counter end={15} /> : 0}+</h2>
          <p>Years Experience</p>
        </div>

        <div className="stat-card">
          <h2>{inView ? <Counter end={250} /> : 0}+</h2>
          <p>Projects Completed</p>
        </div>

        <div className="stat-card">
          <h2>{inView ? <Counter end={500} /> : 0}+</h2>
          <p>Happy Clients</p>
        </div>

        <div className="stat-card">
          <h2>{inView ? <Counter end={100} /> : 0}%</h2>
          <p>Client Satisfaction</p>
        </div>

      </div>
    </section>
  );
}

export default Stats;