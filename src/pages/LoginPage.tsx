import "./LoginPage.css"
import {useState} from 'react'

const LoginPage = () => {
    const [emailValue, setEmailValue] = useState<string>("")
    const [passwordValue, setPasswordValue] = useState<string>("")
    const [data, setData] =useState({})

    const onSubmit = (emailValue: string ,passwordValue: string) => {
        setData({email: emailValue, password: passwordValue})

    }
  return (
    <div className='container'>
      <h1>Login</h1>
      <div className="input-container">
        <label htmlFor="email" >
            email
            </label> 
            <input id="email" data-testid="email"
            value={emailValue}
         onChange={(e)=>setEmailValue(e.target.value)}/>
        </div>
        <div className="input-container">
      <label htmlFor="password">
        password
      </label>
      < input id="password" data-testid="password"
        value={passwordValue}
         onChange={(e)=>setPasswordValue(e.target.value)}/>
      <div>
        </div>
      <button 
      data-testid="submit" 
      onClick={()=>onSubmit(emailValue,passwordValue)}>submit
      </button>
      </div >
      {'email' in data && typeof data.email === 'string' && (
        <p data-testid="welcome-message">Welcome, {data.email}!</p>
      )}
    </div>
  )
}
export default LoginPage