import Navbar from "./Navbar";

export default function HeroSection(){
    
    return(
        <div 
        className="
        bg-[url(/hero_bg.jpg)] bg-cover bg-no-repeat
        h-[95vh] bg-[position:60%_center] bg-[length:70%] 
        sm:bg-[length:200%] bg-[position:center_-10%]
        xl:bg-[position:center_60%] xl:bg-[length:100%]
        ">
            <Navbar />
            <span className="hidden sm:block mt-[35vh] text-center  sm:text-[12vh] xl:text-[20vh]">KFST MEDIA</span>
            <div className="mt-[70vh] flex flex-col items-center justify-end pb-[10vh] sm:mt-[10vh] ">
                <button className="px-8 py-3 bg-white">Kapcsolat</button>
            </div>
        </div>
    );
}