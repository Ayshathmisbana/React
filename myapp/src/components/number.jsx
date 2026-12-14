function Number(){
    let num=[11,28,38,42,55,6,71,81,95,10]
    
    return(
        <div>
            <h1>Array</h1>
            <ul>
                {
                    num.map((num,index)=>(
                    <li>{num} is an {num%2==0?"even number":"odd number"}</li>))
                }
            </ul>
        </div>
    )
}
export default Number