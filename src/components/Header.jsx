
const Header = () => {
  return (
    <header className="px-20 pt-16 pb-3 border-b border-b-black">
        <div className="flex justify-between items-center">
            <h1 className="font-bold text-2xl">EXCLUSIVE</h1>
            <nav className="flex gap-10">
                <a href="#" className="font-normal text-base ">Home</a>
                <a href="#" className="font-normal text-base ">Contact</a>
                <a href="#" className="font-normal text-base ">About</a>
                <a href="#" className="font-normal text-base ">Sign Up</a>
            </nav>
            <div className="gap-7 flex items-center">
                <input type="text" name="" id="" className="w-[240px] h-[38px] py-2 px-5 rounded-md bg-[#F5F5F5] font-normal text-base " placeholder="What are you looking for?"  />
                <div className="flex gap-3 ">
                    <img src="/image.png" alt="heart-logo" className="w-8 h-8" />
                    <img src="/image copy.png" alt="heart-logo" className="w-8 h-8" />
                    <img src="/image copy 2.png" alt="heart-logo" className="w-8 h-8" />
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header