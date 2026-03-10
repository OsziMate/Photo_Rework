import Navbar from "./Navbar";

export default function HeroSection(){
    
    return(
        <div 
    className="
        relative
        bg-[url(/hero_bg_portrait.webp)] 
        bg-no-repeat
        bg-cover
        bg-center
        h-[95vh] 
        w-full

        landscape:bg-[url(/hero_bg.webp)]
        sm:landscape:bg-[url(/hero_bg_wide.webp)]

        xl:bg-[position:10%_45%]

    "
>


            
            <Navbar />

            <span
                className="
                    font-krona text-center
                    text-transparent [-webkit-text-stroke:2px_white] will-change-transform
                    hidden sm:block
                    absolute left-1/2 -translate-x-1/2
                    top-[40vh]
                    w-full
                    sm:text-[12vh] xl:text-[20vh]
                "
                >
                KFST MEDIA
                </span>



            <div className="font-krona absolute bottom-10 left-1/2 -translate-x-1/2 transition delay-100 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
                    <a href="#kapcsolat" className="px-8 py-3 bg-buttonbg rounded-full text-[3vh] text-white [-webkit-text-stroke:0.5px_[#182C4F]] ">
                        Kapcsolat
                    </a>
                    
            </div>

        </div>
    );
}