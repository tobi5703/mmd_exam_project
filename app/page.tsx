import Link from "next/link";
import EventCard from "./components/event_card";

const Home = () => {


    return(
        <div className="w-full  flex flex-col gap-20  items-center">

            <section className="event-carousel content-container bg-bg gap-12 flex flex-col">
                <div className="flex flex-row justify-between w-full">
                    <h2 className="header-one">Events og arrangementer</h2>
                    <div className="w-20 h-20 bg-secondary"></div>
                </div>
 
                <div className="flex flex-row overflow-auto scrollable gap-5">
                    <EventCard />
                    <EventCard />
                    <EventCard />
                    <EventCard />
                    <EventCard />
                    <EventCard />
                    <EventCard />
                </div>
                <div>
                    <Link href="/" className="button-one">Se alle events</Link>
                </div>
            </section>

            <section className="support-us content-container flex flex-col lg:flex-row justify-between gap-4" >
                <div className="lg:w-56/100 w-full hidden lg:block   bg-black">

                </div>
                
                <div className="lg:w-42/100 w-full bg-bg p-5 flex flex-col gap-4">  
                    <h2 className="header-two">
                        Støt os
                    </h2>
                    <p className="xl:w-95 w-full">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed consectetur metus. Aliquam commodo mi ut arcu hendrerit finibus. Ut non quam risus. Aliquam ut magna egestas, egestas justo et, congue nisl.
                    </p>
                    <p className="xl:w-95 w-full">
                        Proin leo tellus, consectetur sit amet lorem eu, tristique vehicula arcu. Fusce at nulla eros. Sed non lacus urna. Ut lobortis hendrerit ligula, nec scelerisque justo porta auctor. Etiam sit amet lacinia urna. Quisque sagittis sapien sit amet tempor vehicula. Nulla eget nisl molestie, porttitor eros id, dictum velit. 
                    </p>
                    <div className="flex flex-row mt-4 gap-4">
                        <div>
                            <Link href="/" className="button-two">Doner</Link>
                        </div>
                        <div>
                            <Link href="/" className="button-one">Bliv Medlem</Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="protektor content-container flex flex-col gap-4 bg-bg items-center">
                <h2 className="header-hero">H.K.H Princesse Marie</h2>
                <div className="flex flex-col xl:flex-row lg:justify-between gap-4 w-8/10 items-center">
                    <div className="bg-black w-90 h-140">

                    </div>


                    <div className=" flex flex-col gap-4 w-100 p-4">
                        <h3 className="header-two">Protektor af ordblindeforeningen Danmark</h3>
                        <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed consectetur metus. Aliquam commodo mi ut arcu hendrerit finibus. Ut non quam risus. Aliquam ut magna egestas, egestas justo et, congue nisl.
                        </p>
                        <p>
                            Proin leo tellus, consectetur sit amet lorem eu, tristique vehicula arcu. Fusce at nulla eros. Sed non lacus urna. Ut lobortis hendrerit ligula, nec scelerisque justo porta auctor. Etiam sit amet lacinia urna. Quisque sagittis sapien sit amet tempor vehicula. Nulla eget nisl molestie, porttitor eros id, dictum velit. 
                        </p>
                        <p>
                            Foto: Steen Brogaard
                        </p>
                        <div>
                            <Link href="/" className="button-two">Læs mere om Protektionerne</Link>
                        </div>
                        </div>
                    
                </div>
            </section>

            <div className="w-full bg-bg flex flex-col items-center">
                <section className="foreningen content-container flex flex-col gap-12 items-center border-primary">
                    <div className="flex flex-row gap-12">
                        <div className="w-56/100 h-40 bg-black">

                        </div>

                        <div className="flex flex-col gap-4 w-42/100">
                            <h2 className="header-one">Ordblindeforeningen</h2>
                            <h3 className="header-two">Mission statement</h3>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed consectetur metus. Aliquam commodo mi ut arcu hendrerit finibus. Ut non quam risus. Aliquam ut m
                            </p>
                            <p>
                                Proin leo tellus, consectetur sit amet lorem eu, tristique vehicula arcu. Fusce at nulla eros. Sed non lacus urna. Ut lobortis hendrerit ligula, nec scelerisque justo porta auctor. Etiam sit amet lacinia urna. Quisque sagittis sapien sit amet tempor vehicula. Nulla eget nisl molestie, porttitor eros id, dictum velit. 
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-row gap-12">
                        <div className="flex flex-col gap-4 w-42/100">
                            <h2 className="header-one">Ordblindeforeningen</h2>
                            <h3 className="header-two">Mission statement</h3>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sed consectetur metus. Aliquam commodo mi ut arcu hendrerit finibus. Ut non quam risus. Aliquam ut m
                            </p>
                            <p>
                                Proin leo tellus, consectetur sit amet lorem eu, tristique vehicula arcu. Fusce at nulla eros. Sed non lacus urna. Ut lobortis hendrerit ligula, nec scelerisque justo porta auctor. Etiam sit amet lacinia urna. Quisque sagittis sapien sit amet tempor vehicula. Nulla eget nisl molestie, porttitor eros id, dictum velit. 
                            </p>
                        </div>

                        <div className="w-56/100 h-40 bg-black">

                        </div>
                    </div>

                    <div>
                        <Link href="/about" className="button-one">Læs mere</Link>
                    </div>                
                </section>
            </div>

            <section className="event-carousel content-container bg-bg gap-12 flex flex-col">
                <div className="flex flex-row justify-between w-full">
                    <h2 className="header-one">Nyheder</h2>
                    <div className="w-20 h-20 bg-secondary"></div>
                </div>

                <div className="flex flex-row overflow-auto scrollable">
                    <div className="events-card">

                    </div>

                     <div className="events-card">

                    </div>

                     <div className="events-card">

                    </div>

                    <div className="events-card">

                    </div>
                </div>
                <div>
                    <Link href="/" className="button-one">Se alle events</Link>
                </div>
            </section>

            <section className="FAQ-main flex flex-col items-center content-container bg-bg gap-4">
                <h2 className="header-hero">
                    FAQ
                </h2>
                <div className="w-120 border-4 border-primary gap-4 flex flex-col p-4">
                    <div className="flex flex-row items-center gap-4">
                        <div className="h-8 w-8 border-2 border-primary bg-white">

                        </div>
                        <h3 className="header-two">Hvad er ordblindhed?</h3>
                    </div>

                    <div className="w-full">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime corrupti beatae dignissimos tenetur, ullam repellat corporis quae quis itaque voluptatibus illo autem sapiente sed, commodi, laborum enim perferendis. Consectetur earum eius eligendi sit quaerat dolor fugiat. Rem provident laudantium totam eaque nam dolore accusamus dolorum? Laborum sint totam architecto magnam?
                    </div>
                </div>

                <div className="w-120 border-4 border-primary gap-4 flex flex-col p-4">
                    <div className="flex flex-row items-center gap-4">
                        <div className="h-8 w-8 border-2 border-primary bg-white">

                        </div>
                        <h3 className="header-two">Hvad er ordblindhed?</h3>
                    </div>

                    <div className="w-full">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime corrupti beatae dignissimos tenetur, ullam repellat corporis quae quis itaque voluptatibus illo autem sapiente sed, commodi, laborum enim perferendis. Consectetur earum eius eligendi sit quaerat dolor fugiat. Rem provident laudantium totam eaque nam dolore accusamus dolorum? Laborum sint totam architecto magnam?
                    </div>
                </div>

                <div className="w-120 border-4 border-primary gap-4 flex flex-col p-4">
                    <div className="flex flex-row items-center gap-4">
                        <div className="h-8 w-8 border-2 border-primary bg-white">

                        </div>
                        <h3 className="header-two">Hvad er ordblindhed?</h3>
                    </div>

                    <div className="w-full">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime corrupti beatae dignissimos tenetur, ullam repellat corporis quae quis itaque voluptatibus illo autem sapiente sed, commodi, laborum enim perferendis. Consectetur earum eius eligendi sit quaerat dolor fugiat. Rem provident laudantium totam eaque nam dolore accusamus dolorum? Laborum sint totam architecto magnam?
                    </div>
                </div>

                <div>
                    <Link href="/" className="button-two">Se alle spørgsmål</Link>
                </div>
            </section>
          

        </div>
    )
}

export default Home;