import vv from "../pages/Vector.png";
import aa from "../pages/Artboard 1 1.png";
import aaa from "../pages/abc (2).png";
export default function Content3(){
    return(
        <div className="2xl:flex 2xl:items-center">

                <div className="items-center">
                    <div className="2xl:pt-[140px] 2xl:text-8xl 2xl:font-bold font-montserrat 2xl:pl-[200px] text-2xl pt-[80px] pl-[10px] font-extrabold xl:pt-[190px] xl:text-6xl xl:pl-[30px] md:text-5xl md:mt-[100px] md:ml-[37px] lg:ml-[200px]">
                        <h1 className="font-montserrat ">Daily Hint <span className="text-red-600">Example Preview</span></h1>
                        
                        <div className="relative 2xl:mt-[100px] 2xl:pl-[800px] mt-[40px] pl-[17px] xl:mt-[86px] xl:pl-[550px] md:mt-[60px] md:pl-[350px]">
                        <img src={vv} alt="vv" className="absolute 2xl:w-[800px] w-[330px] 2xl:h-[680px] xl:w-[470px] xl:h-[380px] md:w-[345px]"/>
                        <img src={aa} alt="aa" className="absolute 2xl:w-[900px] 2xl:-mt-[80px] 2xl:-ml-[90px] 2xl:pl-[10px] w-[400px] -mt-[30px] -ml-[25px] xl:w-[500px] xl:-mt-[48px] md:w-[420px] md:-mt-[40px]"/>
                        </div>

                        <h1 className="text-red-500 2xl:text-5xl 2xl:pt-[200px] font-montserrat font-semibold text-2xl pt-[378px] xl:text-5xl xl:pt-[70px] md:text-4xl md:pt-[30px]">Today's Hint</h1>
                        <p className="font-montserrat font-semibold 2xl:text-3xl 2xl:pt-5 text-sm pt-[5px] 2xl:w-[700px] w-[400px] xl:pt-5 xl:text-xl xl:w-[500px] md:pt-5">Swap your evening chips for a handful of <br/>almonds. You'll feel fuller, and studies show <br/>it reduces midnight snacking by 30%</p>



                       <div className="flex items-center 2xl:space-x-4 2xl:pt-4 2xl:pl-[2px] 2xl:pt-[30px] 2xl:text-3xl text-gray-500 font-medium text-sm pt-4 space-x-2 pl-[3px] pt-[28px] xl:text-2xl">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle 2xl:h-8 2xl:w-8 h-4 w-4 text-white bg-red-600 xl:h-8 xl:w-8">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <path d="m9 11 3 3L22 4"></path>
            
            </svg>
            <span className="font-montserrat">Tap Hints+ to see the science</span>

                </div>





             <div className="flex items-center 2xl:space-x-4 2xl:pt-4 2xl:pl-[2px] 2xl:pt-[30px] 2xl:text-3xl text-gray-500 font-medium text-sm pt-4 space-x-2 pl-[3px] pt-[28px] xl:text-2xl">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle 2xl:h-8 2xl:w-8 h-4 w-4 text-white bg-red-600 xl:h-8 xl:w-8">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <path d="m9 11 3 3L22 4"></path>
            
            </svg>
            <span className="font-montserrat">Tap Hint++ to try 3 simple swaps tonight</span>

                </div>  


<p className="font-montserrat 2xl:pt-[30px] 2xl:text-3xl text-gray-500 font-medium text-sm pt-4 pl-[3px] xl:text-2xl xl:pt-[37px]">You earn <span className="font-bold">200 points</span> every time you explore a <br/>Hint+. Progress toward your next trophy <br/>today!</p>


<img src={aaa} alt="aaa" className="2xl:w-[243.36px] 2xl:h-[207px] 2xl:mt-10 2xl:-ml-[250px]  w-[70px] h-[70px] -ml-[10px] xl:w-[270px] xl:h-[150px] xl:-ml-[200px] md:-ml-[60px] md:w-[120px] md:mt-[30px]"/>

                    </div>

                </div>
        </div>
    )
}