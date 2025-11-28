import react from 'react'
import HeaderComponent from './header'

const BodyComponent = () => {
    return (
        <div className='photo mb-10'>
            <HeaderComponent />
            <div className='p-20 25 ml-12'>
                <h1 className='font-normal text-8xl capitalize text-green-950 font-ruberoid'>Чистый воздух</h1>
                <h1 className='font-normal text-8xl capitalize text-green-950 font-ruberoid'>Вместе с</h1>
                <h1 className='font-normal text-8xl capitalize text-green-600 font-ruberoid'>Pascal vent</h1>
                <h5 className='w-140 mt-8 font-normal text-2xl capitalize text-green-600 font-roboto'>Проектирование, поставка и монтаж систем вентиляции и кондиционирования</h5>
            </div>
            <div className='w-80 flex justify-between'>
                <div className='ml-35 flex justify-between w-40 items-center gap-3'>
                    <img className='w-8 h-8'src='./public/pin 1.svg'></img>
                    <h6 className='w-40 text-green-800 font-roboto'>Московский регион, Москва</h6>
                </div>
                <div className='ml-35 flex justify-between w-80 items-center gap-3'>
                    <img className='w-8 h-8'src='./public/telephone-handle-silhouette 1.svg'></img>
                    <h6 className='w-40 text-green-800 font-roboto'>+ 7 492 373 63 31  + 7 424 367 89 29</h6>
                </div>
            </div>
            <button className='w-90 h-18 rounded-3xl text-2xl font-ruberoid text-stone-50 bg-green-200 ml-50 mr-15 mt-12 shadow-lg pb-1.5 mb-8'>Оставить заявку</button>
        </div>
    )
}

export default BodyComponent