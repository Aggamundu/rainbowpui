import Image from "next/image";
export default function Header({ image }: { image: string }) {
  return (
    <div className="bg-green-500 h-[20vh] relative">
      <Image
        src={image}
        alt="Header Image"
        fill
        className="object-cover"
        sizes="100vw"
      />
    </div>
  );
}