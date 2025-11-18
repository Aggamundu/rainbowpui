import Image from "next/image";
import Link from "next/link";

export default function NavButton({
  text,
  href,
  image
}: {
  text: string;
  href: string;
  image: string;
}) {
  return (
    <Link href={href} className="relative group w-1/6">
      <Image
        src={image}
        alt={text}
        fill
        className="object-cover"
      />
      <div className="relative flex items-center justify-center h-full p-2">
        <span className="text-black font-bold text-sm">
          {text}
        </span>
      </div>
    </Link>
  );
}