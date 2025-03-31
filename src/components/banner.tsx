interface BannerProps {
  title: string;
  image: string;
}
export default function Banner({ title, image }: BannerProps) {
  return (
    <section
      className="relative w-full h-[100vh] bg-cover bg-no-repeat bg-fixed"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="w-full h-full bg-black/30"></div>
      <h1 className="absolute z-10 left-[7%] bottom-[7%]">{title}</h1>
    </section>
  );
}
