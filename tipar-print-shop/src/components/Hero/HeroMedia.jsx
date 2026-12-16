import ProductCounter from "./ProductCounter.jsx";

function HeroMedia({ image, productCount }) {
  return (
    <div className="relative">
      <img
        src={image}
        alt="Типография «Типар»"
        className="w-full h-[220px] sm:h-[380px] rounded-2xl object-cover"
      />

      <ProductCounter count={productCount} />
    </div>
  );
}
export default HeroMedia;
