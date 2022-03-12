import { DataContext } from "../AppLayout";
import { useContext, useEffect } from "react";
import imgError404 from "./error.png";
import "./style.scss";

function PageNotFound() {
  const { setActiveIndex, setLoading, setVariant } = useContext(DataContext);
  useEffect(() => {
    setVariant(true);
    setLoading(false);
    setActiveIndex(-1);
  }, []);
  return (
    <div className="loading_container">
      <img alt={"404 page"} width={400} src={imgError404} />
      <h3>Sorry! Page Not Found</h3>
    </div>
  );
}

export default PageNotFound;
