const buttonVariants = {
    "primary": "bg-[#5046e4] text-white rounded-xl flex items-center cursor-pointer",
    "secondary": "bg-[#e0e7fe] text-[#3e38a7] rounded-xl flex items-center cursor-pointer"
}

interface ButtonProps {
   variant : keyof typeof buttonVariants; 
   size: "sm" | "md" | "lg" ;
   text: string;
   startIcon ?: any ;
   endIcon ?: any ;
   onClick?: ()=> void
}

const sizeVariants = {
    "sm": "py-1 px-2",
    "md": "py-2 px-4",
    "lg": "py-4 px-6"
}

const Button  = (props : ButtonProps) => {
  return (
      <button className= { `${buttonVariants[props.variant]} ${sizeVariants[props.size]}`} onClick={props.onClick} >{props.startIcon ?
        <div className="pr-2">{props.startIcon}</div> : null } 
      {props.text}</button>
  )
}


export default Button
