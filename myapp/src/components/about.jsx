// function About(){
//     return(
//         <div>
//             <h1>About me</h1>
//             <p>My name is Ayshath Misbana C.A.I am a 20 year old.I am coming from kasaragod. .</p>
//         </div>
//     )
// }
// export default About

function About(){
    let fruits=['apple','orange','kiwi','chikku']
    return(
        <div>
            <ul>
                {
                    fruits.map((i,index,x)=>(
                    <li>{i}</li>))
                }
            </ul>
        </div>
    )
}
export default About
