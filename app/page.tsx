export default function Portfolio() {
  const skills = {
    comfortable: [
      "Python",
      "Java",
      "OpenCV",
      "YOLOv8",
      "Git",
      "Linux",
    ],
    exploring: [
      "TensorFlow",
      "PyTorch",
      "Reinforcement Learning",
      "Robotics",
      "Computer Vision",
    ],
  };

  const projects = [
    {
      title: "Real-Time Crowd Detection & Multi-Object Tracking",
      description:
        "Built a surveillance pipeline using YOLOv8 and BoTSORT for real-time crowd detection and persistent person tracking.",
      tech: ["YOLOv8", "BoTSORT", "Python", "OpenCV"],
    },
    {
      title: "Peptide-HLA Binding Prediction",
      description:
        "Developed Bi-LSTM and ensemble machine learning models to predict peptide-protein binding affinity.",
      tech: ["Bi-LSTM", "Scikit-learn", "Python", "ML"],
    },
    {
      title: "Reinforcement Learning Reactor Control",
      description:
        "Implemented a PPO-based reinforcement learning agent for reactor power stabilization simulations.",
      tech: ["Reinforcement Learning", "PPO", "Python"],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex justify-between items-center px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">Lalith Chandra</h1>

        <div className="flex gap-6">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>
      </nav>

      <section className="text-center py-32 px-6">
        <h1 className="text-6xl font-extrabold leading-tight">
          AI & ML Portfolio
        </h1>

        <p className="mt-8 text-gray-300 max-w-3xl mx-auto text-lg">
          Computer Vision, AI, Reinforcement Learning and Intelligent Systems.
        </p>

        <div className="flex justify-center gap-5 mt-10">
          <a
            href="https://github.com/lalithchandra17"
            target="_blank"
            className="px-6 py-3 rounded-2xl bg-cyan-500 text-black font-semibold"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/lalith-chandra-bb22b32a4"
            target="_blank"
            className="px-6 py-3 rounded-2xl border border-white/20"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <section id="about" className="px-8 py-20 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <p className="text-gray-300 text-lg leading-8">
          I am a B.Tech Computer Science student specializing in AI & ML at VIT
          Amaravati. I enjoy building real-world AI systems involving computer
          vision, robotics, reinforcement learning, and tracking systems.
        </p>
      </section>

      <section id="skills" className="px-8 py-20 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
              Comfortable With
            </h3>

            <div className="flex flex-wrap gap-4">
              {skills.comfortable.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
              Exploring
            </h3>

            <div className="flex flex-wrap gap-4">
              {skills.exploring.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="px-8 py-20 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-black border border-white/10 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-8 border-t border-white/10 text-gray-500">
        © 2026 Lalith Chandra
      </footer>
    </div>
  );
}