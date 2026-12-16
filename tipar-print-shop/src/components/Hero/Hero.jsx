import HeroContent from "./HeroContent.jsx";
import HeroMedia from "./HeroMedia.jsx";
import heroImage from "../../assets/hero_logo.jpg";

function Hero({ count }) {
  return (
    <section className="bg-page">
      <div
        className="mx-auto 
                grid max-w-6xl 
                grid-cols-1
                items-center 
                gap-8 lg:gap-12 
                px-4 py-10 sm:px-6 sm:py-16 
                lg:grid-cols-2 
                lg:py-20"
      >
        <HeroContent
          label="Типография · Тирасполь · с 1898 года"
          title="Печатаем то, что запоминается"
          description="Визитки, листовки, календари, книги, упаковка и этикетки. Выберите продукцию в каталоге и оформите заявку онлайн — менеджер свяжется с вами и уточнит детали."
        />

        <HeroMedia image={heroImage} productCount={count} />
      </div>
    </section>
  );
}

export default Hero;
