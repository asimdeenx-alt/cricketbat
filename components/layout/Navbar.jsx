import Logo from "@/components/ui/Logo";
import NavMenu from "@/components/layout/NavMenu";
import SearchBar from "@/components/layout/SearchBar";
import HeaderActions from "@/components/layout/HeaderActions";
import MobileMenu from "@/components/layout/MobileMenu";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white">
      <div className="container-x flex h-[68px] items-center gap-3 lg:h-[76px] lg:gap-8">
        <MobileMenu />
        <Logo className="shrink-0" />
        <NavMenu />
        <div className="ml-auto hidden w-full max-w-[300px] lg:block xl:max-w-[340px]">
          <SearchBar />
        </div>
        <HeaderActions />
      </div>
      {/* Mobile & tablet search row */}
      <div className="container-x pb-3 lg:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
