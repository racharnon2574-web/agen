import React from 'react'
import Photo from '../Components/photo'

function Home() {
    return (
        <div >
            {/* ส่วนที่1 */}
            <div className='flex p-7 justify-around max-md:flex-col-reverse '>
                <div className='flex items-center'>
                    <div className='flex-col p-5'>
                        <h1 className=' text-5xl font-bold text-pink-500 '>เริ่มต้นอาชีพใหม่กับเมืองไทยประกันชีวิต</h1>
                        <h2 className=' text-2xl '>สร้างรายได้เสริม พร้อมโอกาสเติบโตในอาชีพที่มั่นคง</h2>
                        <div className='flex ' >
                            <button className="btn btn-secondary m-1">ติดต่อตัวแทน</button>
                            <button className="btn btn-secondary btn-soft m-1">ดูรายละเอียด</button>
                        </div>
                    </div>
                </div>
                <div className='bg-pink-500 rounded-xl p-5' >
                    <Photo />
                </div>
            </div>
            {/* ส่วนที่2 */}
            <div className='bg-pink-200 p-7'>
                ทำไมต้องสมัครกับเรา
            </div>
            <div className='bg-pink-200 p-7'>
                คุณสมบัติและสิ่งที่ได้รับ
            </div>
            <div className='bg-pink-200 p-7'>
                พร้อมเริ่มอาชีพใหม่แล้วหรือยัง
            </div>
        </div>
    )
}

export default Home
