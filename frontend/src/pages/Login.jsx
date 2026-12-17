import "./Login.css";

function Login (){

    function handleSubmit(event){
        event.preventDefault();
        alert("Login from submitted. Authentication will be added later.")
    }

    return(
        <main className="login-page">
           <div className="login-card">
           
            <div className="login-header">

                <div className="medical-logo">
                    <span>✚</span>
                </div>

                <h1 className="brand-name">Better<span>Med</span></h1>

                <h2 className="system-name">
                    Hospital Management System
                </h2>

                <div className="header-line"></div>

                <p className="welcome-text">
                    Welcome Back!
                </p>

                <p className="login-subtitle">
                    Sign in to access your healthcare portal
                </p>

                </div>
            
            
            <form className="login-form"  onSubmit={handleSubmit}>
                
                
                <div className="input-group">
                    <label htmlFor="email">Username or Email</label>
                    <input
                     type="text"
                     id="email"
                     name="email"
                     placeholder="Enter your username or email"
                    
                    />
                    </div>    


                    <div className="input-group">
                        <label htmlFor="password">password</label>
                        <input 
                            type="password" 
                            name="password"
                            id="password"
                            placeholder="Enter your password"
                         />

                    </div>

                    <div className="login-options">
                        <label className="remember-option">
                            <input 
                                type="checkbox"
                                name="rememberMe"
                            />
                            <span>Remember me</span>
                        </label>

                        <a href="/forgot-password"  className="forgot-link">
                          Forgot password?
                        </a>
                    </div>

                    <button className="sign-in-button" type="submit" > Sign In </button>

                    <div className="create-account">
                        <p>
                            Don't have an account?
                            <a href="/register" className="register-link">
                            Create Account
                            </a>
                        </p>

                    </div>

                
            </form>
           
        </div>
        </main>
     
    );
}
export default Login;