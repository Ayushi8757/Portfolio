import React from "react";
import "./Portfolio.css";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      image:
        "https://blog.educationnest.com/wp-content/uploads/2023/10/Untitled-design-2023-10-27T144159.540-1024x853.jpg",
      title: "RealEstate System",
      description: "Modern web application built with React",
    },
    {
      id: 2,
      image:
        "https://images.ctfassets.net/lzny33ho1g45/2p7KLk6qiVfWH8R6DefigP/4ed9b5a2d4a8dc7f5491417e48ef0d82/apple-notes-hero.jpg?fm=jpg&q=31&fit=thumb&w=1520&h=760",
      title: "Keep Notes App",
      description: "Full-featured online note taking platform",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/opengraph/1x1.png?mark=https%3A%2F%2Fimages.unsplash.com%2Fopengraph%2Flogo.png&mark-w=64&mark-align=top%2Cleft&mark-pad=50&h=630&w=1200&blend=https%3A%2F%2Fimages.unsplash.com%2Fphoto-1705077031869-51b60754302a%3Fcrop%3Dfaces%252Cedges%26h%3D630%26w%3D1200%26blend%3D000000%26blend-mode%3Dnormal%26blend-alpha%3D10%26mark-w%3D750%26mark-align%3Dmiddle%252Ccenter%26mark%3Dhttps%253A%252F%252Fimages.unsplash.com%252Fopengraph%252Fsearch-input.png%253Fw%253D750%2526h%253D84%2526txt%253Dweather%252Bapp%2526txt-pad%253D80%2526txt-align%253Dmiddle%25252Cleft%2526txt-color%253D%252523000000%2526txt-size%253D40%2526txt-width%253D660%2526txt-clip%253Dellipsis%2526auto%253Dformat%2526fit%253Dcrop%2526q%253D60%26auto%3Dformat%26fit%3Dcrop%26q%3D60%26ixid%3DM3wxMjA3fDB8MXxzZWFyY2h8Mnx8d2VhdGhlciUyMGFwcHxlbnwwfHx8fDE3NTgwNzQ1Mjl8MA%26ixlib%3Drb-4.1.0&blend-w=1&auto=format&fit=crop&q=60",
      title: "Weather App",
      description: "application with real-time features",
    },
    {
      id: 4,
      image:
        "https://marketplace.canva.com/EAGHa_G_wo0/1/0/1131w/canva-black-frasurbane-portfolio-cover-a4-document-4sUhPrZZpJQ.jpg",
      title: "Portfolio Website",
      description: "Responsive portfolio showcase with animations",
    },
    {
      id: 5,
      image:
        "https://marketplace.canva.com/EAGHa_G_wo0/1/0/1131w/canva-black-frasurbane-portfolio-cover-a4-document-4sUhPrZZpJQ.jpg",
      title: "Portfolio Website",
      description: "Responsive portfolio showcase with animations",
    },
  ];

  return (
    <div className="portfolio" id="portfolio">
      <div className="portfolio-header">
        <h3 style={{ color: "black" }}>Recent Projects</h3>
        <span>Portfolio</span>
      </div>

      <div className="portfolio-slider">
        {projects.map((project) => (
          <div className="portfolio-item" key={project.id}>
            <img src={project.image} alt={project.title} />
            <div className="portfolio-content">
              <h3 className="portfolio-title">{project.title}</h3>
              <p className="portfolio-description">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
