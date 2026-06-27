import axios from 'axios'
import React, { useEffect } from 'react'
import Image from '../Images/photo-1542549300-f44fe5ea9d82.avif'

function Listing() {

    return (
        <>
            <div style={{
                paddingBottom: '30px',
                margin: 'auto'

            }}>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                    <img style={{ width: '25px', height: '25px' }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdgAWWvj8Oy0N65WibHM9AqaWPyreM9v4Jg8NS2wbHXmJcrdYf7wOjfmxI&s=10" alt="" />
                    <h5>Test</h5>
                </div>
                <h1 style={{ fontWeight: '700', margin: 0 }}>alkye</h1>
                <span>The easiest test you will ever do</span>
            </div>

            <div
                style={{
                    width: 'auto',
                    height: '500px'
                }}
            >
                <img
                    style={{ objectFit: 'cover', height: '100%', width: '100%' }}
                    src={Image} alt="" />
            </div>

            <div style={{ padding: '30px' }}>
                <p style={{ backgroundColor: '#000', width: 'fit-content', borderRadius: '20px', padding: '5px', textAlign: 'center' }}>
                    <span style={{ color: '#fff' }}>Photography</span>
                </p>
                <h5 style={{ textAlign: 'start' }}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard
                    dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it
                    to make dummy text for Letraset's Body Type sheets. </h5>

                <p>
                    Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock,
                    a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage,
                    and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of
                    "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during
                    the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32
                </p>
            </div>
        </>
    )
}

export default Listing