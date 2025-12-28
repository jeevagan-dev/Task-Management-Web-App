import React from 'react'

function InputField(props) {
  return (
   <input className='w-full outline-none' required onChange={props.onChange} type={props.type} value={props.value} name={props.name} placeholder={props.placeholder} />
  )
}

export default InputField;