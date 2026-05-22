import { FaCaretDown } from "react-icons/fa";
import { useState } from "react";
import logo from '../../../src/assets/logo.png'

const Header = () => {

    const [menuOpen, setMenuOpen] = useState(false)

    const openMenu = () => {
        setMenuOpen(!menuOpen)
    }
return(
    <>
    <header className="flex justify-center relative">
           <div className="
            absolute
            h-1
            w-[clamp(100px,98vw,100vw)]
            
            bg-[url('/brushtest2.png')] 
            bg-contain
            bg-center
            bottom-0
            "
            style={{
                maskImage: 'linear-gradient(to left, transparent, black 15%, black 95%, transparent)'
                }}
            ></div>

      <div className="flex justify-between h-20 items-center  font-bebas text-2xl relative w-[80vw]">

        <div className="">
          <img src={logo} className="w-25 h-auto" />
        </div>

        <div>
          <nav>
            <ul className="max-[980px]:hidden flex text-[rgb(40,40,40)]">
              <li className="mx-5 cursor-pointer">PIVA</li>
              <li className="mx-5 cursor-pointer">NAŠA PRIČA</li>
              <li className="mx-5 cursor-pointer">PIVNICA</li>
              <li className="mx-5 cursor-pointer">PROIZVODI</li>
              {/* <li className="mx-5 cursor-pointer">NOVOSTI</li> */}
              <li className="mx-5 cursor-pointer">KONTAKT</li>
            </ul>

            {/* mobile menu */}

            { menuOpen && 
            <ul className="md:hidden absolute top-20 left-0 w-full bg-black text-white flex flex-col items-center py-5">
              <li className="mx-5 cursor-pointer">PIVA</li>
              <li className="mx-5 cursor-pointer">NAŠA PRIČA</li>
              <li className="mx-5 cursor-pointer">PIVNICA</li>
              <li className="mx-5 cursor-pointer">PROIZVODI</li>
              {/* <li className="mx-5 cursor-pointer">NOVOSTI</li> */}
              <li className="mx-5 cursor-pointer">KONTAKT</li>
            </ul>
            }

          </nav>
        </div>
        
        <div className="flex">
            <button className="md:hidden text-xl cursor-pointer mx-2" onClick={() => openMenu()}> ☰ </button>
            <button className="cursor-pointer flex items-center text-[rgb(240,163,5)]"><span>HR</span><FaCaretDown/></button>
        </div>
      </div>
    </header>
    </>
)
}

export default Header