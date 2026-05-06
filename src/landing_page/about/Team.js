import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">People</h1>
      </div>

      <div
        className="row p-3 mt-5 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5 text-center">
          <img
            src="media/images/rahulBlog.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-5">Rahul kumar Singh</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-6 p-5">
          <p>
            Rahul started his journey in software development with a strong
            interest in building real-world applications and improving his
            technical skills. Through continuous learning and hands-on projects,
            he is steadily shaping his career in the tech industry.
          </p>
          <p>
            He has experience working with technologies like JavaScript, React,
            Node.js, and databases, and is focused on becoming a proficient full
            stack developer.
          </p>
          <p>Exploring new technologies is his passion.</p>
          <p>
            Connect on{" "}
            <a
              className="text-muted"
              style={{ textDecoration: "none" }}
              href=""
            >
              LinkedIn |
            </a>{" "}
            <a
              className="text-muted"
              style={{ textDecoration: "none" }}
              href=""
            >
              Instagram |
            </a>{" "}
            <a
              className="text-muted"
              style={{ textDecoration: "none" }}
              href="https://github.com/RahulKumarsingh2001"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
