import type { ButtonProps } from "./types/basic";

function Button({text,handler}: ButtonProps){
    return (
        <>
            <button onClick={handler}>{text}</button>
        </>
    )
}
export default Button;