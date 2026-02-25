import React from 'react'
import FooterMiniComp from './FooterMiniComp'
import { MapPin, Phone, MailPlus } from 'lucide-react'



const Footer = () => {
    return (
        <div className='bg-zinc-900'>
            <div className='max-w-7xl mx-auto flex items-center justify-around max-sm:flex-col max-sm:items-start'>
                <FooterMiniComp
                    icon={<MapPin />}
                    content={{ title: "Find Us", info: ['Pune, Maharashtra'] }}
                />
                <FooterMiniComp
                    icon={<Phone />}
                    content={{ title: "Call Us", info: ['+91 1234567890'] }}
                />
                <FooterMiniComp
                    icon={<MailPlus />}
                    content={{ title: "Mail Us", info: ['support@example.com'] }}
                />
            </div>
            <p className='text-center text-gray-600 py-4'>Copyright © 2024, All Right Reserved.</p>
        </div>
    )
}

export default Footer