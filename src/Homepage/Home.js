import Header from './Header/Header'
import Footer from './Footer/Footer'
import WhyNLabs from './Body/WhyNLabs/WhyNLabs'
import MySlideShow from './Body/SlideShow/MySlideShow'
import EnjoySound from './Body/EnjoySound/EnjoySound'
import LatestProduct from './Body/LatestProduct/LatestProduct'
import BrowseCategory from './Body/BrowseCategory/BrowseCategory'
import VideoGallery from './Body/VIdeoGallery/VideoGallery'

export default function Home() {

    return <>

        <Header />
        <MySlideShow />        
        <WhyNLabs />
        <EnjoySound />
        <LatestProduct />
        <VideoGallery />
        <BrowseCategory />
        <Footer />

    </>

}