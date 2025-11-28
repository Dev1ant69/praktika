import React from "react"

const HeaderComponent = () => {
  return (
    <div className='flex justify-between items-center py-4 px-4'>
      <img className='h-12' src="/Logo.svg" alt="photo" />
      
      <div className='hidden md:flex space-x-8'>
        <a href='#' className='text-zinc-600 text-xl whitespace-nowrap'>услуги</a>
        <a href='#' className='text-zinc-600 text-xl whitespace-nowrap'>о нас</a>
        <a href='#' className='text-zinc-600 text-xl whitespace-nowrap'>польза продукта</a>
        <a href='#' className='text-zinc-600 text-xl whitespace-nowrap'>оборудование</a>
        <a href='#' className='text-zinc-600 text-xl whitespace-nowrap'>этапы работы</a>
        <a href='#' className='text-zinc-600 text-xl whitespace-nowrap'>отзывы</a>
      </div>
      
      <button className='px-8 py-3 rounded-2xl text-xl font-ruberoid text-white bg-green-500 shadow-lg'>
        связаться
      </button>
    </div>
  )
}

export default HeaderComponent