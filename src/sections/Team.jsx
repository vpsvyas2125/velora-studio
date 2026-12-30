import { ArrowUpRight } from "lucide-react";

import stylist1 from "../assets/images/stylist-1.jpg";
import stylist2 from "../assets/images/stylist-2.jpg";
import stylist3 from "../assets/images/stylist-3.jpg";

const teamMembers = [
  {
    image: stylist1,
    name: "Ananya Rao",
    role: "Creative Hair Director",
    experience: "6 YEARS EXPERIENCE",
  },
  {
    image: stylist2,
    name: "Arjun Mehta",
    role: "Senior Grooming Expert",
    experience: "8 YEARS EXPERIENCE",
  },
  {
    image: stylist3,
    name: "Rohan Kapoor",
    role: "Skin & Beauty Specialist",
    experience: "7 YEARS EXPERIENCE",
  },
];

function Team() {
  return (
    <section className="team-section" id="team">

      <div className="team-heading">
        <div>
          <span className="section-eyebrow">
            THE PEOPLE BEHIND THE ART
          </span>

          <h2>
            Meet the hands
            <br />
            <em>behind your beauty.</em>
          </h2>
        </div>

        <p>
          Great transformations begin with great people.
          Meet the creative professionals who bring
          passion, precision and artistry to every experience.
        </p>
      </div>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <div className="team-card" key={member.name}>

            <div className="team-image">
              <img src={member.image} alt={member.name} />

              <a href="#contact" className="team-contact">
                <ArrowUpRight size={21} />
              </a>
            </div>

            <div className="team-info">
              <span>{member.experience}</span>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>

          </div>
        ))}
      </div>

      <div className="team-bottom">
        <p>YOUR STYLE DESERVES AN EXPERT TOUCH.</p>

        <a href="#contact">
          MEET YOUR STYLIST
          <ArrowUpRight size={17} />
        </a>
      </div>

    </section>
  );
}

export default Team;