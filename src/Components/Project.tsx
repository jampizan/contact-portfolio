import { Link } from 'react-router-dom';

export default function Project() {
  const projects = [
    {
      id: 1,
      title: "React Routes",
      description: "Guide to implement client-side routing in a React application and design a multi-page interface using Bootstrap.", 
      image: "public/BookRequest.png",
      path: "https://jampizan.github.io/mg-lab6-pizan/" 
    },
    {
      id: 2,
      title: "Typescript and Rendering",
      description: "Creating a simple student dashboard with conditional rendering, lists, and fragments.",
      image: "public/it.png",
      path: "https://jampizan.github.io/FG_LAB2_Pizan//"
    },
    {
      id: 3,
      title: "Portfolio",
      description: "An interactive personal portfolio built with React and TypeScript that showcases my creative projects and skills in web development and visual storytelling.",
      image: "public/portfolio.png",
      path: "https://jampizan.githubp.io/my_portfolio/"
    }
  ];

  const styles = {
    container: {
      backgroundColor: "#ffdbda",
      color: "#db7fbe",
      minHeight: "100vh",
      padding: "80px 10%",
      fontFamily: "Victor mono",
    },
    header: {
      textAlign: "center" as const,
      fontSize: "40px",
      fontWeight: "700",
      letterSpacing: "2px",
      textTransform: "uppercase" as const,
      marginBottom: "80px",
    },
    grid: {
      display: "flex", 
      flexWrap: "wrap" as const,
      justifyContent: "center",
      gap: "60px",
    },
    card: {
      textAlign: "center" as const, 
      display: "flex",
      flexDirection: "column" as const,
      alignItems: "center", 
      maxWidth: "350px", 
    },
    image: {
      width: "100%",
      aspectRatio: "16/9",
      objectFit: "cover" as const,
      marginBottom: "25px",
      border: "10px solid #db7fbe",
    },
    projectTitle: {
      fontSize: "1.1rem",
      fontWeight: "600",
      marginBottom: "10px",
      textTransform: "uppercase" as const,
    },
    projectDescription: {
      fontSize: "0.9rem",
      lineHeight: "1.6",
      color: "#000000",
      marginBottom: "20px",
    },
    viewLink: {
      color: "#000000",
      textDecoration: "none",
      fontSize: "0.85rem",
      fontWeight: "600",
      textTransform: "uppercase" as const,
      letterSpacing: "1px",
      borderBottom: "1px solid #000000",
      paddingBottom: "2px",
      transition: "0.3s opacity",
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Projects</h1>
      <div style={styles.grid}>
        {projects.map((project) => (
          <div key={project.id} style={styles.card}>
            <img src={project.image} alt={project.title} style={styles.image} />
            <h3 style={styles.projectTitle}>{project.title}</h3>
            <p style={styles.projectDescription}>{project.description}</p>
            
            <Link to={project.path} style={styles.viewLink}>
              View Project →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}