import React from 'react'
import Header from '../../Homepage/Header/Header'
import Footer from '../../Homepage/Footer/Footer'
import imgProduct from '../../Media/category/amplifers/X5.5D.png'

import { BASE_URL } from '../../_config/env'

import { Slide as Slider } from 'react-slideshow-image'

import './style.scss'

export default class Specifications extends React.Component {

    constructor() {
        super()

        let a = window.location.pathname
        a = a.split('/')
        this.modalNo = String(a[3]).toLowerCase().replaceAll('+', ' ')
        this.category = String(a[2]).toLowerCase().replaceAll('+', ' ')
        this.productData = null
        this.folderLocation = ''

        console.log('model no: ', this.modalNo)
        console.log('category: ', this.category)

        this.sliderSettings = {
            indicators: true,
            autoplay: true,
            arrows: false,
            // indicators: i => (<div className="indicator"></div>)
        }

    }

    async getDataFromApi() {

        let url = BASE_URL + `/database/media/categories/${this.category}/specs/${String(this.modalNo).toUpperCase()}.json`
        console.log('api', url)
        let res = await fetch(url, { method: 'GET' })
        let data = await res.json()
        console.log(data.data)
        this.productData = data.data
        this.folderLocation = this.productData['folder_location']
        this.forceUpdate()
    }

    componentDidMount() {
        this.getDataFromApi()
    }

    render() {

        if (this.productData == null)
            return <></>

        let specTableRow;

        if (this.productData['specifications'] != undefined) {
            specTableRow = Math.round((this.productData['specifications'].length) / 2)
            specTableRow = `repeat(${specTableRow}, 1fr)`
        }

        let pickPowerCol = this.productData['peak_power']
        if (pickPowerCol != null || pickPowerCol != undefined)
            pickPowerCol = `repeat(${pickPowerCol.length}, 1fr)`

        let mainWidth = window.innerWidth
        let awidth = mainWidth
        if (mainWidth > 768)
            awidth = (mainWidth / 2) - 80
        else
            awidth = `calc(${awidth}px - 60px)`

        return <>

            <Header activeIndex={1} isVariant />

            <div class='specifications-page container main-margin'>

                <div class='fixWithGrid col2' style={{ alignItems: 'flex-start' }}>

                    <div>
                        <h1 class='fix-align-center' >{this.productData['title']}</h1>
                        <div class='slider' style={{ width: awidth }}>
                            <Slider {...this.sliderSettings}>
                                {
                                    this.productData['images'].map((url) => {
                                        let loc = this.folderLocation + url
                                        return <>
                                            <div>
                                                <a href={loc} target='_blank'>
                                                    <img src={loc} />
                                                </a>
                                            </div>
                                        </>
                                    })
                                }
                            </Slider>
                        </div>
                    </div>

                    <div>
                        <div class='mobile-spacer'>
                            <div class='vspacer4' />
                        </div>
                        <div class='fixWithFlex' style={{ flexWrap: 'wrap', gap: 'var(--spacing4)' }}>
                            {
                                this.productData['features_top'].map((item) => {
                                    return <>
                                        <div>
                                            <h2>{item['label']}</h2>
                                            <h6 class='text-normal fix_value'>{item['value']}</h6>
                                        </div>
                                    </>
                                })
                            }
                        </div>
                    </div>

                </div>

                {
                    this.productData['peak_power'] && <>
                        <div class='vspacer4' />
                        <div class='vspacer4' />

                        <div class='details'>

                            <h3>{this.productData['power_title'] ? this.productData['power_title'] : "PEAK POWER"}</h3>
                            <div class='vspacer4' />
                            <div class='vspacer4' />
                            <div class='fixWithGrid fix-mobile-peak-power' style={{ gridTemplateColumns: pickPowerCol }}>

                                {
                                    this.productData['peak_power'].map((item) => {
                                        return <>
                                            <div>
                                                <h5 class='text-normal'>{item['label']}</h5>
                                                <div class='vspacer2' />
                                                <h3 class='info'>{item['value']}</h3>
                                            </div>
                                        </>
                                    })
                                }

                            </div>
                            <div class='vspacer4' />

                        </div>

                    </>
                }

                {
                    this.productData['specifications'] && <>

                        <div class='vspacer4' />
                        <div class='vspacer4' />

                        <div class='specs'>

                            <div>
                                <h3>Specifications</h3>
                            </div>

                            <div class='vspacer4' />

                            <div class='specTable' style={{ gridTemplateRows: specTableRow }}>
                                {
                                    this.productData['specifications'].map((item) => {
                                        return <>
                                            <div class='fixWithFlex'>
                                                <div style={{ flexGrow: 1 }}>{item['label']}</div>
                                                <div class='info'>{item['value']}</div>
                                            </div>
                                        </>
                                    })
                                }
                            </div>

                        </div>


                    </>
                }

                {
                    this.productData['features_bottom'] && <>

                        <div class='vspacer4' /><div class='vspacer4' />

                        <div class='features'>

                            <div>
                                <h3>FEATURES </h3>
                            </div>

                            <div class='vspacer4' />

                            <div>
                                <ul>
                                    {
                                        this.productData['features_bottom'].map((item) => {
                                            let data = item['label']
                                            data = String(data).toLowerCase()
                                            return <li>{data}</li>
                                        })
                                    }
                                </ul>
                            </div>

                        </div>

                    </>
                }

                {
                    this.productData['ideal_for'] && <>

                        <div class='vspacer4' /><div class='vspacer4' />

                        <div class='ideal_for'>

                            <h3>IDEAL FOR</h3>
                            <div class='vspacer4' />
                            <div class='vspacer3' />

                            <div class='fixWithGrid col3'>

                                {
                                    this.productData['ideal_for'].map((item) => {
                                        return <>
                                            <div>
                                                <h4 class='info'>{item['label']}</h4>
                                                <p>{item['value']}</p>
                                            </div>
                                        </>
                                    })
                                }

                            </div>

                        </div>


                    </>
                }

                {
                    this.productData['applications'] && <>

                        <div class='vspacer4' /><div class='vspacer4' />

                        <div class='ideal_for'>

                            <h3>APPLICATIONS</h3>

                            <div class='vspacer4' />
                            <div class='vspacer3' />

                            <div class='fixWithGrid col3'>

                                {
                                    this.productData['applications'].map((item) => {
                                        return <>
                                            <div>
                                                <h4 class='info'>{item['label']}</h4>
                                                <p>{item['value']}</p>
                                            </div>
                                        </>
                                    })
                                }

                            </div>

                        </div>



                    </>
                }

            </div>

            <Footer />
        </>
    }

}