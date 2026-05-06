import { Link } from 'react-router-dom';

export default function Home() {
  const styles = {
    container: {
      backgroundColor: "#ffdbda", 
      color: "#db7fbe",
      minHeight: "100vh",
      fontFamily: "Victor Mono",
      display: "flex",
      flexDirection: "column" as const,
    },
    header: {
      backgroundColor: "#db7fbe", 
      padding: "20px 60px",
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      gap: "30px",
    },
    navLink: {
      color: "#000000",
      textDecoration: "none",
      fontSize: "0.95rem",
      fontWeight: "500",
      transition: "0.3s",
    },
    mainContent: {
      display: "flex",
      flexDirection: "row" as const,
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 10%",
      gap: "80px",
      flex: 1,
    },
    imageContainer: {
      flexShrink: 0,
    },
    image: {
      width: "420px",
      height: "auto",
      display: "block",
      boxShadow: "0 10px 30px #fcbfe8",
    },
    textSection: {
      maxWidth: "550px",
    },
    titleBox: {
      padding: "15px 25px",
      display: "inline-block",
      position: "relative" as const,
      marginBottom: "30px",
    },
    title: {
      fontSize: "72px",
      fontWeight: "800",
      margin: 0,
      lineHeight: "1.1",
      letterSpacing: "-2px",
    },
    description: {
      fontSize: "1.15rem",
      lineHeight: "1.7",
      color: "#000000",
      fontWeight: "300",
    },
  };

  return (
    <div style={styles.container}>

      <main style={styles.mainContent}>
        <div style={styles.imageContainer}>
          <img 
            src="src/assets/jampizan.jpg" 
            alt="Mai" 
            style={styles.image} 
          />
        </div>

        <div style={styles.textSection}>
          <div style={styles.titleBox}>
            <h1 style={styles.title}>
              My<br />Portfolio
            </h1>
          </div>
          
          <p style={styles.description}>
            I am a Jamaica Vildan Pizan, 21 years old from Camalaniugan, Cagayan. <strong> I am a
            Multimedia Arts student </strong> based in <strong> Baguio </strong> 
            with a deep passion for visual storytelling. I believe that every moment—whether 
            it's a quiet morning in the mountains or a complex digital interface—has a story 
            worth capturing. My work is a blend of clean design, thoughtful photography, 
            and a constant search for inspiration in the <strong>natural world</strong>.
            </p>
        </div>
      </main>
    </div>
  );
}