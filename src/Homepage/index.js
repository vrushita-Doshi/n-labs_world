import { Helmet } from "react-helmet";
import { lazy, useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";

const WhyNLabs = lazy(() => import("./WhyNLabs"));
const MySlideShow = lazy(() => import("./SlideShow"));
const EnjoySound = lazy(() => import("./EnjoySound"));
const LatestProduct = lazy(() => import("./LatestProduct"));
const BrowseCategory = lazy(() => import("./BrowseCategory"));
const VideoGallery = lazy(() => import("./VideoGallery"));

function Home() {
  const { setLoading } = useContext(DataContext);

  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <div>
      <Helmet>
        <title>
          Public Address (PA) System Manufacturers In India | N Labs
        </title>
        <meta
          name="keywords"
          content="homepage, contact, address, social, media, amplifiers, latest, products, videos, youtube, team, support, service"
        />
        <meta
          name="description"
          content="N Labs is the leading manufacturer and supplier of best in class portable PA system in India known for its exceptional performance and reliability."
        />
      </Helmet>
      <MySlideShow />
      <WhyNLabs />
      <EnjoySound />
      <LatestProduct />
      {/* <VideoGallery /> */}
      <BrowseCategory />
    </div>
  );
}

export default Home;
