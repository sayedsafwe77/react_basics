type ButtonProps = {text: string,handler: () => void};
function Button({text,handler}: ButtonProps){
    return (
        <>
            <button onClick={handler}>{text}</button>
        </>
    )
}
export default Button;