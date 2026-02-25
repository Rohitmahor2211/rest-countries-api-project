import React from 'react'
const FooterMiniComp = (e) => {
    const { title, info } = e.content || { title: "Find Us", info: [] };
    return (
        <>
            <div className='flex items-center gap-4 px-10 py-4 max-md:px-4 '>
                <div className='text-3xl '>{e.icon}</div>
                <div>
                    <h1 className='font-bold '>{title}</h1>
                    {Array.isArray(info) ? (
                        info.map((line, index) => <p key={index} className='text-sm '>{line}</p>)
                    ) : (
                        <p className='text-sm '>{info}</p>
                    )}
                </div>
            </div>
        </>
    )
}

export default FooterMiniComp