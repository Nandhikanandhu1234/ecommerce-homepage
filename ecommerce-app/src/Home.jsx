function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section style={hero}>
        <div style={heroText}>
          <p style={{ letterSpacing: "2px" }}>SPRING / SUMMER COLLECTION</p>
          <h1>Get up to 30% Off<br />New Arrivals</h1>
          <button style={btn}>SHOP NOW</button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
          alt="fashion"
          style={heroImg}
        />
      </section>

      {/* CATEGORY SECTION */}
      <section style={categorySection}>
        <CategoryCard title="WOMEN'S" />
        <CategoryCard title="ACCESSORIES" />
        <CategoryCard title="MEN'S" />
      </section>
    </div>
  );
}

/* CATEGORY CARD COMPONENT */
function CategoryCard({ title }) {
  return (
    <div style={categoryCard}>
      <h3>{title}</h3>
    </div>
  );
}

/* STYLES */
const hero = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "60px",
  background: "#f2f2f2"
};

const heroText = {
  maxWidth: "50%"
};

const heroImg = {
  width: "40%",
  borderRadius: "10px"
};

const btn = {
  marginTop: "20px",
  padding: "12px 24px",
  background: "red",
  color: "#fff",
  border: "none",
  cursor: "pointer"
};

const categorySection = {
  display: "flex",
  justifyContent: "space-around",
  padding: "40px"
};

const categoryCard = {
  width: "250px",
  height: "150px",
  background: "#ddd",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  cursor: "pointer"
};

export default Home;



