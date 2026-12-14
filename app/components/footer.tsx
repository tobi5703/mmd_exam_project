import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="w-full bg-bg mt-40 flex flex-col items-center ">
            <div className="content-container flex flex-row justify-between gap-4 footer-content">
                <div className="w-1/3 border-2 border-black flex flex-col gap-4 ">
                    <div className=" flex flex-row items-center gap-4">
                        <Image 
                        width={80}
                        height={80} 
                        src="/Logo.png" 
                        alt="logo for Ordblindeforeningen Danmark"
                        />
                        <div className="flex flex-col header-three">
                            <p><span style={{fontWeight: "bold"}}>Ordblinde</span>foreningen</p>
                            <p>Danmark</p>
                            
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 ml-24">
                        <div>
                            <p>Blekinge Boulevard 2</p>
                            <p>2630 Taastrup</p>
                        </div>

                        <div>
                            <p>Blekinge Boulevard 2</p>
                            <p>2630 Taastrup</p>
                        </div>

                        <div>
                            <p>Blekinge Boulevard 2</p>
                            <p>2630 Taastrup</p>
                        </div>

                        <p>
                            Kontor@ordblind.org
                        </p>

                        <p>
                            Vejledning: 69 13 80 07
                        </p>

                        <p>
                            Sekretariat: 36 75 10 88
                        </p>

                        <div>
                            <p>Blekinge Boulevard 2</p>
                            <p>2630 Taastrup</p>
                        </div>
                    </div>
                </div>

                <div className="w-1/3 flex flex-col gap-8 border-2 border-black">
                    <p>
                        I Ordblindeforeningens Vejledningscenter står vi klar til at hjælpe både privatpersoner, fagfolk, skoler og virksomheder. Vores professionelle vejledning er gratis for alle!
                    </p>
                    
                    <div>
                        <p>
                            Telefonnummer til vejledningscenter:
                        </p>
                        <p>
                            69 13 80 07
                        </p>
                    </div>

                    <div>
                        Har du brug for at blive ringet op, så send en kort mail eller lydfil med navn, telefonnummer og evt. emne til kontor@ordblind.org. Du hører fra os hurtigst muligt. Denne service er kun tiltænkt personer med særlige behov.
                    </div>
                </div>
                

                <div className="w-1/3  border-2 border-black flex flex-col gap-8">
                    <div>
                        <p>Information til de frivillige</p>
                        <ul className="flex flex-col">
                            <li>- Til di frivillige</li>
                            <li>- Årsberetninger</li>
                            <li>- Årsregnskaber</li>
                        </ul>
                    </div>

                    <div>
                        <p>Information til de frivillige</p>
                        <ul className="flex flex-col">
                            <li>- Til di frivillige</li>
                            <li>- Årsberetninger</li>
                            <li>- Årsregnskaber</li>
                        </ul>
                    </div>

                    <div>
                        <p>Information til de frivillige</p>
                        <ul className="flex flex-col">
                            <li>- Til di frivillige</li>
                            <li>- Årsberetninger</li>
                            <li>- Årsregnskaber</li>
                        </ul>
                    </div>
                </div>
                </div>

               
        </footer>
    )
}

export default Footer;