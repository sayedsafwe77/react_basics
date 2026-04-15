import React, { useRef } from "react";

function Input(){
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const handleFormSubmittion = (e: React.FormEvent)=>{
        e.preventDefault();
        if(emailRef?.current){
            emailRef.current.value = 'sameh' 
        }
        // console.log(,passwordRef.current);
    }
    return (
        <>
        <form action="" onSubmit={handleFormSubmittion}>
            <input type="text" ref={emailRef} name="email" placeholder="enter email" />
            <input type="password" ref={passwordRef} name="password" placeholder="enter password" />
            <input type="submit" value="Submit" />
        </form>
        </>
    )
}
export default Input;