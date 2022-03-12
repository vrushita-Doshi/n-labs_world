import { useState } from "react";
import { Navigate } from "react-router-dom";

function FooterForm() {
  const [mainUrl, setUrl] = useState(null);

  let data = {
    name: "",
    phone: "",
    email: "",
    message: "",
  };

  const setData = (key, value) => {
    data[key] = value;
  };

  const isValid = () => {
    let flag = true;
    let error = [];
    if (data.name.length == 0) {
      error.push("Name is require.");
      flag = false;
    }
    if (data.phone.length == 0) {
      error.push("Phone is require.");
      flag = false;
    }
    if (data.message.length == 0) {
      error.push("Email is require.");
      flag = false;
    }
    let str = "";
    error.forEach((data) => {
      str += data + "\n";
    });
    alert(str);
    return flag;
  };

  const handelSubmit = () => {
    if (!isValid()) {
      return;
    }

    let { name, phone, email, message } = data;
    let wpMessage = encodeURI(
      `My self ${name}, my phone number ${phone} and email is ${email}. My purpose is following: ${message}`
    );
    let url = `https://wa.me/+919409767676?text=${wpMessage}`;
    setUrl(url);
    window.location.replace(url);
  };

  if (mainUrl) return <Navigate replace={false} to={mainUrl} />;
  else
    return (
      <>
        <form onSubmit={(e) => e.preventDefault()}>
          <h5>CONTACT US</h5>
          <p>Let us know how we can help you? </p>
          <div className="vspacer4" />
          <input
            onChange={(e) => setData("name", e.target.value)}
            maxLength={42}
            placeholder={"Name"}
          />
          <div className="vspacer4" />
          <div className="vspacer1" />
          <input
            onChange={(e) => setData("phone", e.target.value)}
            maxLength={13}
            placeholder={"Phone"}
          />
          <div className="vspacer4" />
          <div className="vspacer1" />
          <input
            onChange={(e) => setData("email", e.target.value)}
            maxLength={50}
            placeholder={"Email"}
          />
          <div className="vspacer4" />
          <div className="vspacer1" />
          <input
            onChange={(e) => setData("message", e.target.value)}
            maxLength={150}
            placeholder={"Message"}
          />
          <div className="vspacer4" />
          <div className="vspacer2" />
          <div className="fixWithGrid col2">
            <div className="text">Let us know how we can help you?</div>
            <div className="align-right">
              <button onClick={handelSubmit}>
                SEND MESSAGE
                <i className="fa fa-angle-right" />
              </button>
            </div>
          </div>
          <div className="vspacer2" />
        </form>
      </>
    );
}

export default FooterForm;
