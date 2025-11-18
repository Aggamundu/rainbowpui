import Image from "next/image";
export default function Avatar({ image, biography }: { image: string, biography: string }) {
  return (
    <div className = "flex flex-col  px-custom1 bg-green-500">
      <div className="relative w-60 h-60">
        <Image
          src={image}
          alt="Avatar"
          fill
          className="rounded-full object-cover"
        />
      </div>
      <p>{biography}</p>
      <a>Tumblr link</a>
      <a>twitter link</a>
      <a>bluesky link</a>
    </div>
  );
}