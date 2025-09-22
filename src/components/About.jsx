import React from "react";

function About() {
  return (
    <div
      name="About"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20"
    >
      <div>
        <h1 className="text-3xl font-bold mb-5">About</h1>
        <p>
         Hello, I'm Ankit Kumar Shrivastwa, a passionate Web Developer and a 3rd-year IT student with a strong interest in the MERN Stack. 
         I enjoy building impactful and visually appealing web applications, and
         I’m constantly learning new technologies to improve my skills and create meaningful solutions.
        </p>
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Education & Training
        </h1>
        <span>
          <ul>
            <li>Bachelor of Science in Information Technology (BSCIT),Patliputra University Patna, 2026–Present</li>
            <li>Cimage group of Institution Patna (2023–2026)</li>
            <li>Full Stack Web Development (MERN)</li>
            <li>React & Node.js Bootcamp, Udemy</li>
          </ul>

          {/* [Degree/Certification], [Institution], [Year] [Degree/Certification],
          [Institution], [Year] [Relevant Course], [Platform/Institution],
          [Year] */}
        </span>
        {/* <br /> */}
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Skills & Expertise
        </h1>
        <span>
          <p>Programming Languages: JavaScript (ES6+), HTML, CSS, SQL, Java,</p>
          <p>Frameworks & Tools: React.js, Node.js, Express.js, MongoDB, Git, Vite</p>
          <p>Design Principles: Responsive Design, UI/UX Fundamentals, Component-Based Architecture</p>
          <p>Problem-Solving: Strong analytical and debugging skills</p>
          <p>Collaboration & Communication: Effective team player, good verbal and written communication</p>
        
          {/* Proficient in [Programming Languages] Experienced with [Software
          Tools/Technologies] Strong grasp of [Design Principles/Concepts]
          Excellent problem-solving skills Effective communicator and
          collaborator */}
        </span>
        {/* <br /> */}
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Professional Experience
        </h1>
        <span>
            Web Development Intern, ABC Tech Solutions, Jun 2024 – Aug 2024: Worked on developing responsive web pages using React.js and integrated APIs with Node.js backend.
            Frontend Developer (Freelance), Personal Project / Client Work, Jan 2024 – May 2024: Designed and implemented interactive user interfaces for a portfolio website using HTML, CSS, and JavaScript.
            University Projects, XYZ University, 2023 – Present: Built a full-stack MERN application for a student management system as part of coursework.
            Mini Projects, Self-Learning, 2023 – Present: Explored technologies like MongoDB, Express.js, React.js, Node.js by creating small full-stack projects and dashboards.

          {/* [Job Title], [Company/Organization], [Dates] [Brief description of
          responsibilities and achievements] [Job Title],
          [Company/Organization], [Dates] [Brief description of responsibilities
          and achievements] [Freelance/Contract Work], [Client/Organization],
          [Dates] [Brief description of projects and contributions] */}
        </span>
        <br />
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Achievements & Awards
        </h1>
        <span>
          [Award/Recognition], [Organization/Institution], [Year] [Achievement],
          [Organization/Platform], [Year]
        </span>
        <br />
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Mission Statement
        </h1>
        <p>
        My mission is to leverage my skills and creativity to deliver innovative web development solutions with a focus on 
        the MERN Stack that exceed client expectations and contribute positively to the digital landscape. 
        I am committed to continuous learning and growth, always seeking new challenges and opportunities to expand my horizons.
        </p>
      </div>
    </div>
  );
}

export default About;
