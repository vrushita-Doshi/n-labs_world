import React from 'react'

import Header from '../Homepage/Header/Header'
import MySlideShow from '../Homepage/Body/SlideShow/MySlideShow'
import Footer from '../Homepage/Footer/Footer'

import imgCabinets from '../Homepage/Body/BrowseCategory/images/1.png'
import imgAmp from '../Homepage/Body/BrowseCategory/images/2.png'
import imgSubwoofers from '../Homepage/Body/BrowseCategory/images/3.png'
import imgArray from '../Homepage/Body/BrowseCategory/images/4.png'
import imgSpeakers from '../Homepage/Body/BrowseCategory/images/5.png'
import imgMics from '../Homepage/Body/BrowseCategory/images/6.png'

import './style.scss'

export default class Product extends React.Component {

    constructor() {
        super()

        let a = window.location.href

        this.categoryList = [
            { title: 'Amplifiers', banner: imgAmp, loc: a + '/Amplifiers' },
            { title: 'Microphones', banner: imgMics, loc: a + '/Microphones' },
            { title: 'Speakers AND HF\s', banner: imgSpeakers, loc: a + '/Speakers+AND+HFS' },
            { title: 'Line array', banner: imgArray, loc: a + '/Line+array' },
            { title: 'Cabinets', banner: imgCabinets, loc: a + '/Cabinets' },
            { title: 'Sub-woofers', banner: imgSubwoofers, loc: a + '/Sub-woofers' },
        ]

    }

    render() {

        return <>
            <Header />
            <MySlideShow />

            <div class='main-margin product-category-page container'>

                <h2>PRODUCT CATEGORIES</h2>
                <h4 class='text-normal'>All the products are listed below: </h4>
                <div class='vspacer4' />

                <div class='fixWithGrid col2'>

                    {
                        this.categoryList.map((item) => {
                            return <>
                                <div onClick={() => window.location = item['loc']} class='product-grid-item'>
                                    <div><img src={item['banner']} /></div>
                                    <h3>{item['title']}</h3>
                                </div>
                            </>
                        })
                    }

                </div>

            </div>

            <Footer />

        </>

    }

}