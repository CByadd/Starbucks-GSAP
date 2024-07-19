import SectionTitle from "./SectionTitle";





const About = ({ minHeight }) => {

  


  return (
    <section
      className="about wrapper"
      style={minHeight ? { minHeight: "100vh" } : null}
    >
      <SectionTitle title="About" />
    
      <p className="about_text">
      Starbucks is a globally recognized coffeehouse chain known for its premium coffee and unique café experience. Founded in 1971 in Seattle, Washington, the company has grown to become a cultural icon, offering a wide range of coffee beverages, teas, and pastries. Its stores are designed to provide a welcoming atmosphere for customers to relax, work, or socialize.
      </p>
      <p className="about_text">
      In addition to its popular beverages, Starbucks is committed to ethical sourcing and environmental sustainability. The company supports coffee farmers through initiatives like the Coffee and Farmer Equity (C.A.F.E.) Practices and strives to reduce its environmental impact through efforts such as reducing waste and promoting recycling. This dedication to quality and responsibility has helped Starbucks maintain a loyal customer base and a strong global presence.
      </p>
      
    </section>
  );
};

export default About;
