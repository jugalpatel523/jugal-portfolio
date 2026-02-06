import Image from "next/image";

type Props = {
  width?: number;
  height?: number;
};

export default function ProfileImage({
  width = 300,
  height = 420,
}: Props) {
  return (
    <div
      className="relative overflow-hidden border border-white/10 bg-black"
      style={{ width, height }}
    >
      <Image
        src="/profile.png"
        alt="Jugal Patel"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
