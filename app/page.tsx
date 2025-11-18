import Avatar from "./components/Avatar";
import Header from "./components/Header";
import NavButton from "./components/NavButton";
import Carousel from "./components/Carousel";
const slides = [
  "/roblox.png",
  "/lads.png",
  "/roblox.png",
]
export default function Home() {
  return (
    <div className="flex flex-col mt-custom1 ml-custom2 mr-custom2 relative">
      <Header image="/roblox.png" />
      <div className="flex flex-row w-full justify-between mt-custom1 mb-custom1">
        <NavButton text="illustration" href="/" image="/roblox.png" />
        <NavButton text="graphic design" href="/about" image="/roblox.png" />
        <NavButton text="commissions" href="/contact" image="/roblox.png" />
        <NavButton text="NSFW" href="/contact" image="/roblox.png" />
      </div>
      <main className="flex flex-row min-h-screen w-full">

        <div className="flex flex-col w-[50%]">
          <Avatar image="/roblox.png" biography="Hi it me blah blah you may know me from blah blah" />
        </div>

        <div className="max-w-[50%]">
          <Carousel autoSlide={true} autoSlideInterval={3000}>
            {slides.map((s, index) => (
              <img src={s} alt={`slide ${index + 1}`} key={index} />
            ))}
          </Carousel>
        </div>
      </main>
    </div>
  );
}
