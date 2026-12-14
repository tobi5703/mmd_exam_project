import Link from "next/link";

const Home = () => {


    return(
        <div className="w-full bg-primary  flex flex-col gap-20  items-center">

            <section className="event-carousel content-container bg-bg gap-12 flex flex-col">
                <div className="flex flex-row justify-between w-full">
                    <h2 className="header-one">Events og arrangementer</h2>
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

        </div>
    )
}

export default Home;