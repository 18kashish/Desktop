import bb from "../pages/bg.png";
import mm from "../pages/mobile.png";
import bbb from "../pages/head.png";
export default function Content1({props}) {
    return (
        <div className="2xl:flex 2xl:items-center w-full">
            <div className="2xl:relative flex items-center">

                <img src={bb} alt="bb" className="2xl:w-[2390px] 2xl:h-[1093px] h-[500px] w-[500px] xl:w-full md:w-full" />

                <img src={mm} alt="mm" className="absolute 2xl:ml-[1340px]  xl:w-[400px] 2xl:mt-5 2xl:w-[804px] 2xl:h-[1068px] 2xl:flex ml-[190px] w-[200px] h-[400px] mt-[100px] xl:ml-[820px] md:w-[400px] md:ml-[426px] lg:ml-[700px]" />

                <img src={bbb} alt="bbb" className="absolute 2xl:w-[451.32px] w-[160px] h-[50px] 2xl:h-[155px] 2xl:-mt-[800px] -mt-[360px] 2xl:ml-[210px] ml-[20px] xl:w-[220px] xl:h-[80px] xl:ml-[110px] md:w-[220px] md:h-[80px]  md:ml-[90px]" />

                <p className="absolute font-montserrat font-bold 2xl:text-7xl 2xl:ml-[210px] ml-[20px] text-xl 2xl:pt-[0px] pt-[80px] xl:text-5xl xl:ml-[120px] md:text-4xl md:ml-[90px]">Small daily {props} <br />choices<span className="text-red-600 ">, big<br /> lifetime results.</span></p>

                <button className="bg-red-600 text-white font-montserrat absolute 2xl:ml-[210px] 2xl:mt-[400px] 2xl:text-2xl 2xl:w-[389px] 2xl:h-[65px] 2xl:rounded-xl text-xs w-[165px] h-[30px] rounded-lg mt-[230px] ml-[20px] xl:ml-[120px] xl:mt-[320px] xl:w-[200px] xl:h-[40px] md:ml-[90px] md:mt-[280px] md:w-[190px] md:h-[40px] md:rounded-xl">Start Your Free Trial Today</button>

            </div>
        </div>
    )
}