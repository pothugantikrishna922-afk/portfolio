import React from "react";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My Portfolio</h1>

      {/* Profile Image */}
      <img
        src="https://via.placeholder.com/150"
        alt="profile"
        style={{ borderRadius: "50%", marginBottom: "20px" }}
      />

      {/* About Me */}
      <h2>About Me</h2>
      <p>
        I am a B.Tech student at Mahindra University interested in software
        development and problem solving. I enjoy learning new technologies and
        building practical applications.
      </p>

      {/* Research Interests */}
      <h2>Research Interests</h2>
      <p>Machine Learning, Web Development</p>

      {/* Personal Details */}
      <h2>Personal Details</h2>
      <p><strong>Name:</strong> P Krishna Sai</p>
      <p><strong>Phone:</strong> 90321XXXXX</p>
      <p><strong>Email (Personal):</strong> pothugantikrishna922@gmail.com</p>
      <p><strong>Email (College):</strong> se23umcs064@mahindrauniversity.edu.in</p>

      {/* Skills */}
      <h2>Skills</h2>
      <p>C, Java, Python, Data Structures</p>
    </div>
  );
}

export default Home;