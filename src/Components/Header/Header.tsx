import React from 'react'

type Props = {
    name: string;
}

const Header = (props: Props) => {
  return (
    <div className='bg-gray-100 sticky top-0 py-5'>
        <label className='font-semibold flex justify-center items-center'>{props.name}</label>
    </div>
  )
}

export default Header