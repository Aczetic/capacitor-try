import { useEffect, useRef, useState } from "react"


const App = ()=>{
  const [flag, setFlag] = useState('');
  const [loading, setLoading] = useState(false);
  const elemRef = useRef<HTMLDivElement>(null);


  useEffect(()=>{
    if(!loading){

      setLoading(true);
      
      fetch('https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/66616e').then(res=>{
        if(res.ok){
          return res.text();
        }
      }).then(data=>setFlag(data as string)).catch(e=>console.log(e)).finally(()=>setLoading(false))
    }
  },[])

  useEffect(()=>{
    flag.split('').forEach((char,i)=>{
      setTimeout(()=>{
        if(elemRef && elemRef.current){
          elemRef.current.textContent += char;
        }
       }, i*500);
    })
  },[flag])
  return <>
  {
    loading ? "loading...":
    <div ref = {elemRef}>

    </div>
  }
  </>
}

export default App;