import Child from "./Child"

let App=()=>{

    let Fruits=["apple","mango","banana","grapes","mangooor"]

    let Places=[{
        city:"bhopal"},
{
    city:"indore"
},{
    city:"ujjain"
}]

let Data=[{id:1,myname:"nishant",mycity:"bhopal"},{id:2,myname:"thakur",mycity:"indore"}]



    // let mydata={
    //     myname:"nishant",
    //     myage:"34",
    //     mycity:"Bhopal"
    // }
    
    return(
        <>
        
        <h1>Props</h1>

        {/* <Child name="Nishant" age={34}/>
        <Child name="thakur" age={54}/> */}

        {/* <Child data={mydata}/> */}

        <ul>
            {Fruits.map((e,i)=>(
                // use () in react and dont write return
                // it gives error that each element should have key
                // "i" stand for indexing
                // each elemnet have its own unique key which is its indexing
                 <li key={i}>{e}</li>
            ))}
        </ul>

        <ul>
            {Places.map((e,i)=>(
                <li key={i}>{e.city}</li>
            ))}
        </ul>

        {Data.map((e)=>(
            <div key={e.id}>
                <h1>{e.myname}</h1>
                <h1>{e.mycity}</h1>
            </div>
        ))}

        </>
    )
}

export default App

