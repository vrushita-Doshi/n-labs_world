import React from 'react'
import './style.scss'

import img1 from './images/1.png'
import img2 from './images/2.png'
import img3 from './images/3.png'
import img4 from './images/4.png'
import img5 from './images/5.png'
import img6 from './images/6.png'

export default function BrowseCategory() {

    return <>

        <div id='product-category' class='main-margin2'>

            <div class='browse_category_container'>

                <h2>BROWSE CATEGORIES</h2>
                <div class='vspacer1' />
                <h4 class='text-normal'>Our products satisfies Indian market needs</h4>

                <div class='hide-space'>
                    <div class='vspacer4' />
                </div>

                <div class='fixWithGrid col3'>

                    <div onClick={() => window.location = '/products/amplifiers'} >
                        <img src={img2} />
                        <h4>Amplifiers</h4>
                    </div>


                    <div onClick={() => window.location = '/products/cabinets'} >
                        <img src={img1} />
                        <h4>SPEAKER<br />CABINETS</h4>
                    </div>

                    <div onClick={() => window.location = '/products/sub-woofers'} >
                        <img src={img3} />
                        <h4>SUB-WOOFERS</h4>
                    </div>

                    <div onClick={() => window.location = '/products/line+array'} >
                        <img src={img4} />
                        <h4>LINE ARRAY</h4>
                    </div>

                    <div onClick={() => window.location = '/products/Speakers+AND+HFS'} >
                        <img src={img5} />
                        <h4>SPEAKERS AND<br />HFS</h4>
                    </div>

                    <div onClick={() => window.location = '/products/microphones'} >
                        <img src={img6} />
                        <h4>MICROPHONES</h4>
                    </div>

                </div>

            </div>

        </div>
    </>

}