import React from 'react'

import { BASE_URL } from '../../_config/env'
import Header from '../../Homepage/Header/Header'
import Footer from '../../Homepage/Footer/Footer'
import './style.scss'

export default class Category extends React.Component {

    constructor() {
        super()

        let a = window.location.pathname.split('/')
        this.categoryName = a[a.length - 1].replaceAll('+', ' ')

        this.mediaFolder = ''
        this.bannerImage = ''
        this.categoryPhrase = ''
        this.categoryList = []

    }

    async getDataFromApi() {

        try {
            let api = BASE_URL + '/database/category.json'
            // console.log('api-string: ', api)
            let res = await fetch(api, { method: 'GET' })
            let data = await res.json()
            let a = data['Categories']
            for (let item of a) {
                let str = item['category_name']
                str = String(str).toLowerCase()
                if (str == this.categoryName.toLowerCase()) {
                    this.categoryList = item['data']
                    this.categoryPhrase = item['text']
                    this.mediaFolder = item['media_folder']
                    this.bannerImage = BASE_URL + this.mediaFolder + item['banner']
                    break;
                }
            }
            console.log('category name', this.categoryName)
            console.log('list', this.categoryList)
            this.forceUpdate()
        }
        catch (e) {
            console.log(e)
        }

    }

    componentDidMount() {
        this.getDataFromApi()
    }

    render() {

        return <>

            <Header activeIndex={1} />

            <div class='category_page'>

                <div>

                    <div class='banner'>
                        <img src={this.bannerImage} />

                        <div class='text'>
                            <h1>{this.categoryName}</h1>
                            <div class='vspacer2' />
                            <p>{this.categoryPhrase}</p>
                        </div>

                    </div>

                    <div class='container main-margin' style={{ paddingTop: 0 }}>

                        <div class='product-list'>

                            {
                                this.categoryList.map((item, index) => {

                                    let flag = index % 2 == 0
                                    let imgUrl = BASE_URL + this.mediaFolder + item['banner']

                                    let str = String(item['title']).replaceAll(' ', '+')
                                    str = str.toLowerCase()
                                    let url = window.location.pathname + '/' + str

                                    return <>
                                        <div class='fixWithGrid col2' onClick={() => window.location = url} >
                                            <div>
                                                <img src={imgUrl} />
                                            </div>
                                            <div class={flag && 'order-1'}>
                                                <h1>{item['title']}</h1>
                                                <h3 class='text-normal'>{item['sub_title']}</h3>
                                                <div class='vspacer3' />
                                                <button>Learn More</button>
                                            </div>
                                        </div>
                                    </>

                                })
                            }


                        </div>

                    </div>
                </div>

            </div>

            <Footer />
        </>

    }

}