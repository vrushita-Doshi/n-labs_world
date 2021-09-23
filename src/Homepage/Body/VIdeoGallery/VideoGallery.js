import React from 'react'
import './style.scss'

import { BASE_URL } from '../../../_config/env'

import { Slide as Slider } from 'react-slideshow-image'

export default class VideoGallery extends React.Component {

    constructor() {
        super()

        let slideCount = 2
        if (window.innerWidth <= 768)
            slideCount = 1
        else
            slideCount = 2

        this.properties = {
            duration: 1000,
            slidesToShow: slideCount,
            slidesToScroll: slideCount,
            autoplay: false,
            indicators: true,
            arrows: false
        };

        this.videoList = null

    }

    async getDataFromApi() {
        let res = await fetch(BASE_URL + '/database/video_gallery.json', { method: 'GET' });
        let data = await res.json()
        this.videoList = data['data']
        this.forceUpdate()
    }

    componentDidMount() {
        this.getDataFromApi()
    }

    render() {

        if (!this.videoList)
            return <></>

        return <>

            <div class='video_gallery_container main-margin2'>

                <div class='container'>
                    <h2>VIDEO GALLERY</h2>

                    <div class='vspacer4' />

                    <Slider  {...this.properties}>

                        {
                            this.videoList.map((item) => {
                                return <>

                                    <div class='slide-item'>
                                        <iframe width='100%' height="400" src={item['url']} title={item['title']} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                                    </div>

                                </>
                            })
                        }

                    </Slider>
                </div>

            </div>

        </>

    }


}