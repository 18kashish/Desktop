import tt from "../pages/team.png";
import llll from "../pages/last.png";
import li from "../pages/line.png";
import { useState ,useEffect } from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaYoutube, FaPinterest, FaInstagram } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";
import { AiOutlineCopyrightCircle } from "react-icons/ai";

export default function Content6(){



    const [firstname,setFirstname]=useState("kashish");
    const [Lastname,setLastname]=useState("verma");
        const [show,setShow]=useState(false);


useEffect(() => {
  
setShow(true);   

}, [])







    // console.log("nameeee",firstname);
    return(
        <div className="2xl:items-center 2xl:flex">
            {show && (
            <div className="items-center">
                <div className="font-montserrat 2xl:text-8xl 2xl:pt-[150px] 2xl:pl-[570px] 2xl:font-bold text-2xl font-extrabold pt-[160px] pl-[4px] xl:text-6xl xl:pl-[240px] xl:pt-[240px] md:text-5xl md:mt-[90px] md:pl-[70px] lg:pl-[230px]">
                    <h1 className="font-montserrat pl-10">Partner<span className="text-red-600"> with HintsWork </span></h1>
                    <p className="2xl:text-4xl text-gray-600 font-thin 2xl:pt-10 pt-7 text-xl 2xl:-ml-[10px] pl-3 xl:text-3xl xl:w-[1200px] xl:-ml-[106px] md:-ml-[20px] 2xl:w-[1400px]"> Are you a brand, wellness coach, or corporate looking to engage your<br/>
                    audience? Partner with us to launch your own Hints and grow together.</p>
                    <img src={tt} alt="tt" className="2xl:w-[568.03px] 2xl:h-[666px] 2xl:-ml-[30px] 2xl:mt-[50px] -ml-[5px] mt-[12px] xl:w-[560px] xl:h-[679px] xl:-ml-[150px] xl:mt-[60px] md:w-[330px] md:h-[650px] md:mt-[35px] md:-ml-[25px] lg:w-[400px] lg:-ml-[100px]"/>
                </div>


                <div className="flex 2xl:-mt-[660px] 2xl:ml-[1200px] ml-[15px] xl:ml-[440px] xl:-mt-[680px] md:-mt-[650px] md:ml-[380px]">
                    <form className="2xl:space-y-6 shadow-lg rounded-2xl bg-white p-6 2xl:w-[600px] space-y-2 w-[365px] xl:space-y-6 xl:w-[600px]  xl:h-[660px] md:h-[630px] lg:ml-[220px] 2xl:-ml-[30px] 2xl:-mt-[20px] -ml-[8px] md:ml-[10px]">

<div className="flex 2xl:space-x-6 space-x-3 xl:space-x-6">
                        <div>
                            <label for="name" className="block font-montserrat py-6 text-gray-600">First Name</label>

                            <input type="text" id="1" className="2xl:w-[253px] 2xl:h-[47px] rounded-2xl border border-black-300 hover:border-red-600 hover:border-4 2xl:px-2 py-2 2xl:space-x-2 px-0 w-[150px] xl:w-[253px] xl:px-2 xl:h-[47px] xl:space-x-2" value={firstname} onChange={(e)=>{setFirstname(e.target.value)
                                // console.log("setting name",firstname)
                            }}/>
                        </div>


                        <div>
                            <label for="name" className="block font-montserrat py-6 text-gray-600">Last Name</label>
                            <input type="text" id="2" className="2xl:w-[253px] 2xl:h-[47px] rounded-2xl border border-black-300 hover:border-red-600 hover:border-4 px-0 w-[150px] 2xl:px-2 py-2 xl:w-[253px] xl:px-2 xl:h-[47px] xl:space-x-2"
                            value={Lastname}
                            onChange={(e)=>{setLastname(e.target.value)
                                console.log("last name",Lastname)
                            }
                        }
                            ></input>
                        </div>

</div>




<div className="flex 2xl:space-x-6 space-x-3 xl:space-x-6">
                        <div>
                            <label for="email" className="block font-montserrat py-6 text-gray-600">Email Address</label>
                            <input type="email" id="3" className="2xl:w-[253px] 2xl:h-[47px] rounded-2xl border border-black-300 hover:border-red-600 hover:border-4 2xl:px-2 py-2 2xl:space-x-2 px-0 w-[150px] xl:w-[253px] xl:px-2 xl:h-[47px] xl:space-x-2"></input>
                        </div>


                        <div>
                            <label for="tel" className="block font-montserrat py-6 text-gray-600">Phone Number</label>
                            <input type="tel" id="4" className="2xl:w-[253px] 2xl:h-[47px] rounded-2xl border border-black-300 hover:border-red-600 hover:border-4 2xl:px-2 py-2 px-0 w-[150px] xl:w-[253px] xl:px-2 xl:h-[47px] xl:space-x-2"></input>
                        </div>

</div>

<div>
    <label for="textarea" className="block font-montserrat py-6 text-gray-600">Write a message...</label>
    <textarea id="5" rows="7" className="2xl:w-[525px] 2xl:h-[147px] rounded-2xl border border-black-300 hover:border-red-600 hover:border-4 py-2 2xl:px-2 2xl:space-x-2 px-0 w-[315px] xl:w-[525px] xl:px-2 xl:h-[147px] xl:space-x-2"></textarea>
    
</div>

<button onClick={()=>{setShow(false);
    alert(`helllooo ${Lastname}`)
}} className="text-white w-[224px] h-[56px] font-montserrat bg-red-600 rounded-2xl  font-bold  " >Book a table</button>

                    </form>
                </div>



<img src={llll} alt="llll" className="w-[327px] h-[149.18px] 2xl:ml-[980px] 2xl:mt-[150px] ml-[35px] mt-[150px] xl:ml-[500px] xl:mt-[195px] md:mt-[200px] md:ml-[290px] lg:ml-[400px]"/>

<div className="bg-[#FFF9E5] 2xl:w-[2280px] 2xl:h-[212px] mt-[95px] flex h-[160px] xl:mt-[83px] md:mt-[120px]">
    <p className="font-montserrat 2xl:ml-[940px] 2xl:mt-[55px] 2xl:text-xl text-md ml-[32px] mt-[25px] xl:ml-[440px] xl:text-xl xl:mt-[24px] md:ml-[270px] lg:ml-[425px]">[terms of use]<span className="2xl:ml-[10px] xl:ml-[10px]"> | </span></p>
    <p className="font-montserrat 2xl:ml-[20px] 2xl:mt-[55px] 2xl:text-xl text-md ml-[3px] mt-[25px] xl:text-xl xl:ml-[10px] xl:mt-[24px]">[privacy policy] <span className="2xl:ml-[10px] xl:ml-[10px]">|</span></p>
    <p className="font-montserrat 2xl:ml-[20px] 2xl:mt-[55px] 2xl:text-xl text-md ml-[3px] mt-[25px] xl:text-xl xl:ml-[10px] xl:mt-[24px]">[contact]</p>

</div>

<div className="flex 2xl:-mt-[100px] 2xl:ml-[910px] 2xl:space-x-16 space-x-7 -mt-[90px] ml-[26px] xl:ml-[420px] xl:space-x-14 md:ml-[244px] md:space-x-9 lg:ml-[400px]" >
    <FaXTwitter size={32} color="black"/>
    <FaFacebookF size={32} color="black"/>
    <AiFillInstagram size={32}/>
    <FaPinterest size={32} color="black"/>
    <FaLinkedinIn size={32} color="black"/>
    <FaYoutube size={32} color="black"/>
   
</div>

<img src={li} alt="li" className="w-full h-[2px] 2xl:mt-[20px] mt-[15px] "/>


<p className="font-montserrat flex 2xl:ml-[1065px] 2xl:text-xl pt-[10px] items-center gap-2 ml-[130px] text-md xl:text-xl xl:ml-[560px] md:ml-[350px] lg:ml-[500px]"><AiOutlineCopyrightCircle />2025 hints work</p>



            </div>
            )}
        </div>
    )
}