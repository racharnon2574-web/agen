import React from 'react'
import Photo from '../Components/photo'

function Home() {
    return (
        <div >
            {/* ส่วนที่1 */}
            <div className='flex p-7 justify-around  max-md:flex-col-reverse '>
                <div className='flex items-center'>
                    <div className='flex-col p-5'>
                        <h1 className=' text-5xl font-bold text-pink-500 '>MTLP88 เมืองไทยประกันชีวิต</h1>
                        <h2 className=' text-2xl '>เปิดโอกาสสู่การเป็นตัวแทนมืออาชีพและที่ปรึกษาทางการเงิน</h2>
                        <div className='flex ' >
                            <button className="btn btn-secondary m-1">สมัครตัวแทน</button>
                            <button className="btn btn-secondary btn-soft m-1">ดูรายละเอียด</button>
                        </div>
                    </div>
                </div>
                <div className='bg-pink-500 rounded-xl p-5' >
                    <Photo />
                </div>
            </div>
            {/* ส่วนที่2 */}
            <div className=' p-7 flex-col justify-center bg-pink-100'>
                <div className='flex-col items-center   '>
                    <h1 className='text-4xl font-bold text-pink-500 flex justify-center'>ทำไมต้องเป็นตัวแทน MTL Thailand?</h1>
                    <h2 className='text-2xl font-bold text-gray-800 flex justify-center'>สิทธิประโยชน์และโอกาสที่คุณจะได้รับ</h2>
                </div>
                {/* ทำไมต้องเป็นตัวแทน */}
                <div className="pt-7 px-4">
                    <div className='flex justify-around pt-7'>
                        <div className='card bg-base-100 w-96 shadow-sm '>
                            <div className="card-body">
                                <h2 className="card-title">รายได้ไม่จำกัด</h2>
                                <p>รายได้จากค่าคอมมิชชั่นและโบนัสตามผลงาน</p>
                            </div>
                        </div>
                        <div className='card bg-base-100 w-96 shadow-sm '>
                            <div className="card-body">
                                <h2 className="card-title">ทำงานอิสระ</h2>
                                <p>ยืดหยุ่นเวลาทำงาน สามารถทำงานเสริมได้</p>
                            </div>
                        </div>
                        <div className='card bg-base-100 w-96 shadow-sm '>
                            <div className="card-body">
                                <h2 className="card-title">ฝึกอบรมฟรี</h2>
                                <p>อบรมความรู้และพัฒนาทักษะการขายอย่างต่อเนื่อง</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className=' p-7'>
                คุณสมบัติและสิ่งที่ได้รับ
            </div>
            <div className='bg-pink-200 p-7'>
                พร้อมเริ่มอาชีพใหม่แล้วหรือยัง
            </div>
        </div>
    )
}

export default Home
