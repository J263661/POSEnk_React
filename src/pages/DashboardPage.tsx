import { Images } from "../assets/images";
const networks = [
  { name: "LinkUp", img: Images.logos.linkup, link: "/linkup", bg: "bg-linkup" },
  { name: "Surf", img: Images.logos.surf, link: "SurfDashboard.aspx", bg: "bg-lyca" },
  { name: "Boom", img: Images.logos.boom, link: "BoomDashboard.aspx", bg: "bg-boom" },
  { name: "T-Mobile", img: Images.logos.tmobile, link: "TMODashboard.aspx", bg: "bg-tmobile" },
  { name: "Ultra", img: Images.logos.ultra, link: "UltraDashboard.aspx", bg: "bg-ultra" },
  { name: "Unidata", img: Images.logos.unidata, link: "EPayRecharge.aspx?Network=67", bg: "bg-uni" },
  { name: "AT&T", img: Images.logos.att, link: "EPayRecharge.aspx?Network=66", bg: "bg-verizon" },
  { name: "Varizon", img: Images.logos.varizon, link: "EmRecharge.aspx?Value=67&VC=VeriZon", bg: "bg-verizon" },
  { name: "H2O Wireless", img: Images.logos.h2o, link: "EmRecharge.aspx?Value=15&VC=H2OMOB", bg: "bg-h2o" },
  { name: "Boss Rev", img: Images.logos.bossrev, link: "EmRecharge.aspx?Value=16&VC=BossMOB", bg: "bg-boss" },
  { name: "Genmobile", img: Images.logos.genmobile, link: "UltraDashboard.aspx", bg: "bg-genmobile" },
  { name: "Liberty", img: Images.logos.liberty, link: "UltraDashboard.aspx", bg: "bg-liberty" },
  { name: "Red Pocket", img: Images.logos.redpocket, link: "UltraDashboard.aspx", bg: "bg-redpocket" },
  { name: "Simple Mobile", img: Images.logos.simplemobile, link: "UltraDashboard.aspx", bg: "bg-simple" },
  { name: "Safe Link", img: Images.logos.safelink, link: "UltraDashboard.aspx", bg: "bg-safelink" },
  { name: "Sin Pin", img: Images.logos.sinpin, link: "UltraDashboard.aspx", bg: "bg-sinpin" },
  { name: "Total Wireless", img: Images.logos.totalwireless, link: "UltraDashboard.aspx", bg: "bg-totalwire" },
  { name: "Telcel", img: Images.logos.telcel, link: "UltraDashboard.aspx", bg: "bg-telcel" },
  { name: "Tracfone", img: Images.logos.tracfone, link: "UltraDashboard.aspx", bg: "bg-tracfone" },
  { name: "Net10", img: Images.logos.net10, link: "UltraDashboard.aspx", bg: "bg-net10" },
  { name: "Go Smart", img: Images.logos.gosmart, link: "UltraDashboard.aspx", bg: "bg-gosmart" },
  { name: "Rivertel", img: Images.logos.rivertel, link: "RivertelDashboard.aspx", bg: "bg-totalwire" },
];
export default function DashboardPage() {

  return (
     <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 
                px-4 py-6  ">
      {networks.map((item, i) => (
        <a
          key={i}
          href={item.link}
          className={`flex items-center justify-center
    h-25 
    p-0 m-[15px_0_5px]
    rounded-[5px] border  
    shadow-[12px_12px_15px_#bac0d2,-3px_-4px_15px_#e8f0ff]
    origin-bottom-right transform-gpu
    transition-all duration-200 ease-in-out
    hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[3px_3px_1px_#6e6e6e]
    focus:not-active:translate-x-[5px] focus:not-active:translate-y-[5px]
    focus:not-active:shadow-[0px_0px_10px_#000000]
    focus:not-active:bg-[#e4e4e4] focus:not-active:text-[#dedede]
    dark:bg-gray-400 dark:border-gray-900 dark:shadow-none dark:hover:shadow-none dark:text-white
    ${item.bg}`}  >
          <img src={item.img} alt={item.name} className="object-contain w-30" />
        </a>
      ))}

      {/* Sign-up Button */}
      <div className="butn  col-span-2 flex items-center justify-center mt-6">
        <a
        href="#"
        className="bg-[#253b47] text-white text-[16px] border-2 border-[#3c4c54] 
          rounded-[12px] font-semibold px-6 py-2 
          transition-all duration-700 ease-in hover:bg-[#2a353a] "
      >
        Click here to Sign up T-Mobile/Ultra Mobile
      </a>
      </div>
      
    </div>
  );
}