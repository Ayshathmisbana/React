// function Home(){
//   return(
//     <div>
//       <h1>Personal diary
//       </h1>
//       <p>This diary is all about me.so that you can understand me using this diary</p>
//     </div>
//   )
// }
// export default Home
function Home()
{
  let isloggedin = true
  let msg;
  
  if(isloggedin)
    {
    msg='Welcome user!'
  }
  else
    {
    msg='please login'
  
  }
  return(
    <div>
      <h1>{msg}</h1>
    </div>
  )
}
export default Home