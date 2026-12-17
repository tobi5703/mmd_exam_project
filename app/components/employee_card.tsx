const EmployeeCard = ({titel , img, periode, telefon, email_en, email_to}: 
    {titel:string, img:any, periode:string, telefon:string, email_en:string, email_to:string}) => {
    return(
        <div className="w-full flex flex-col items-center gap-2">
            <h3 className="header-three">
                {titel ? titel : "Title"}
            </h3>
            <div className="w-full bg-primary h-60"></div>
                <p>
                    Periode: {periode ? periode : "Periode"}
                </p>
                <p>
                    Telefon Nummer: {telefon ? telefon : "12345678"}</p>
                <p> Email 1: {email_en ? email_en : "email@email.email"}</p>
                <p>{email_to ? "Email 2:" + email_to : ""}</p>
        </div>
    )
}

export default EmployeeCard;