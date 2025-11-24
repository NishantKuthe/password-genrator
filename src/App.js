
import { useState , useCallback , useEffect , useRef} from 'react';

function App() {

  const [length, setlength] = useState(8)
  const [numberAllow, setNumberAllow] = useState(false)
  const [specailCharAllow , setSpecialCharAllow] = useState(false)
  const [password , setpassword] = useState("password")

  //userefhook
  const passwordRef = useRef(null)

 const passwordGenrator = useCallback(() => {
  let pass = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  
  if(numberAllow) str += " 0123456789"
  if(specailCharAllow) str += " !@#$%^&*()_+~`|}{[]:;?><,./-="

  for (let i = 0; i <= length; i++) {
    let char = Math.floor(Math.random() * str.length + 1)
    pass += str.charAt(char)
  } 

  setpassword(pass)

 }, [length , numberAllow , setpassword , specailCharAllow])

 const copyPasswordOnClipbaord = useCallback(() => {
 passwordRef.current?.select();
 passwordRef.current?.setSelectionRange(0 ,100)
  window.navigator.clipboard.writeText(password)
 },[password]) 

useEffect(() =>{passwordGenrator()}, [length , numberAllow , specailCharAllow , passwordGenrator]) 


  return (
    <div className='w-full max-w-md mx-auto shadow-lg rounded-lg
    px-4 py-3 my-8 text-orange-400 bg-gray-700'>
      <h1 className='text-white text-center text-lg my-5'>password genrator</h1>
<div className='flex shadow rounded-lg overflow-hidden mb-4'>
 <input type="text"
 value={password}
 className='outline-none w-full py-1 px-3'
 placeholder='password'
readOnly
ref={passwordRef}
></input>
 <button 
 onClick={copyPasswordOnClipbaord}
 className='outline-1 bg-indigo-500 hover:bg-indigo-950 text-white px-3 py-2 shrink-0' >copy</button>

</div>
<div className='flex text-sm gap-x-2'>
<div className='flex items-center gap-x-1'>
  <input type='range'
  min={6}
  max={100}
  value={length}
  className='cursor-pointer'
  onChange={ (e) =>{ setlength(e.target.value)}}
  ></input>

  <label>length : {length}</label>
  <div className='flex items-center gap-x-1'>
   <input type='checkbox'
   defaultChecked={numberAllow}
   id='numberInput'
   onChange={() => {
    setNumberAllow((prev) => !prev);
   }}
  
  ></input>
    <label htmlFor='numberInput'>Numbers</label>
  </div>
  <div className='flex items-center gap-x-1'>
    <input type='checkbox'
   defaultChecked={specailCharAllow}
   id='charactersInput'
   onChange={() => {
    setSpecialCharAllow((prev) => !prev) }}
  ></input>
  <label htmlFor='charactersInput'>Characters</label>
  </div>
</div>

</div>
    </div>
  );
}

export default App;
