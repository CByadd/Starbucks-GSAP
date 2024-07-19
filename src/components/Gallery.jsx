import SectionTitle from "./SectionTitle";
import GalleryItem from "./GalleryItem";

const images = [
  {
    id: 1,
    src: "https://starbucksstatic.cognizantorderserv.com/Items/Large/webP/115304_1.webp",
    title: "Bake In Sriracha Chicken Sourdough",
    category: "Food",
  },
  {
    id: 2,
    src: "https://starbucksstatic.cognizantorderserv.com/Items/Large/webP/100515.webp",
    title: "Iced Signature Chocolate",
    category: "Drinks",
  },
  {
    id: 3,
    src: "https://globalassets.starbucks.com/digitalassets/products/bev/SBX20190624_CaramelAppleSpice.jpg?impolicy=1by1_wide_topcrop_630",
    title: "Caramel Apple Spice",
    category: "Drinks",
  },
  {
    id: 4,
    src: "https://globalassets.starbucks.com/digitalassets/products/food/SBX20210915_Croissant-onGreen.jpg?impolicy=1by1_medium_630",
    title: "Butter Croissant",
    category: "Bakery",
  },
];

const Gallery = () => {
  return (
    <section className="gallery">
      <SectionTitle title="Gallery" needMargin={true} />
      <div className="gallery-wrapper">
        {images.map((image) => (
          <GalleryItem key={image.id} {...image} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
