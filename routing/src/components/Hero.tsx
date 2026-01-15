import Image from "next/image";

const Hero = () => {
  return (
    <div className="relative  h-screen">
      <div className="absolute inset-0 -z-10">
      <Image
        src="/roko.jpeg"
        alt="Hero image"
        fill
        
        style={{objectFit:"cover"}}
      />
      </div>
      <div className="flex items-center justify-center pt-20">
        <h1 className="font-bold text-5xl text-gray-400">Great of the game</h1>
      </div>
    </div>
  );
};

export default Hero;
