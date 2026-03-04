import Navbar from "./Navbar";

export default function HeroSection(){
    
    return(
        <div 
            className="
                relative
                bg-[url(/hero_bg.jpg)] bg-no-repeat
                h-[95vh]

                /* Default (desktop / landscape) */
                bg-cover bg-[position:center_60%]

                /* Tablet portrait */
                sm:portrait:bg-[length:180%] 
                sm:portrait:bg-[position:center_30%]

                /* Large screens */
                xl:bg-[length:100%] xl:bg-[position:center_60%]
            "
        >

            
            <Navbar />

            <span
                className="
                    font-krona text-center
                    text-transparent [-webkit-text-stroke:2px_white]
                    hidden sm:block
                    absolute left-1/2 -translate-x-1/2
                    top-[40vh]
                    w-full
                    sm:text-[12vh] xl:text-[20vh]
                "
                >
                KFST MEDIA
                </span>



            <div className="font-krona absolute bottom-10 left-1/2 -translate-x-1/2">
                    <button className="px-8 py-3 bg-buttonbg rounded-full text-[3vh] text-white [-webkit-text-stroke:0.5px_[#182C4F]]">
                        Kapcsolat
                    </button>
            </div>

        </div>
    );
}