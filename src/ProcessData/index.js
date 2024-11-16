import { useRef, useContext, useEffect } from "react";
import { DataContext } from "../AppLayout";

function ProcessData() {
  const { setLoading, setVariant } = useContext(DataContext);
  const input = useRef();
  const output = useRef();

  useEffect(() => {
    setLoading(false);
    setVariant(true);
  }, [setLoading, setVariant]);

  const convertData = () => {
    let str = input.current.value;
    let a = str.split("\n");
    a = a.map((item) => {
      return item.split("\t");
    });
    a = a.map((pair) => {
      return { label: pair[0], value: pair[1] };
    });
    a = JSON.stringify(a);
    a = String(a).replaceAll("[{", "[\n{");
    a = String(a).replaceAll("}]", "}\n]");
    a = String(a).replaceAll("},", "},\n");
    output.current.value = a;
  };

  return (
    <div class="container main-margin2">
      <h4>Convert Data</h4>
      <textarea width={"100%"} ref={input} />
      <div class="vspacer3" />
      <button onClick={convertData}>Process</button>
      <div class="vspacer3" />
      <h5>Processed output: </h5>
      <textarea ref={output} style={{ width: "100%" }} rows={10} />
    </div>
  );
}

export default ProcessData;
