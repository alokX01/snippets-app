import Link from "next/link";

const Navbar = () => {
  return (
    
      <div className="absolute z-10 text-white w-full">

      <nav className="container mx-auto flex items-center justify-between h-14">
        <h1 className="text-xl font-bold">
          <Link href="/">Home</Link>
        </h1>

        <div className="flex gap-4">
          <Link href="/performance">Performance</Link>
          <Link href="/reliability">Reliability</Link>
        </div>
        
      </nav>
      </div>
    
  );
};

export default Navbar;
