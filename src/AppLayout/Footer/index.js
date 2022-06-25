import React from "react";
import "./style.scss";
import FooterForm from "./Form";
import SvgRightArrow from "./right-arrow.svg";

function Footer() {
  return (
    <>
      <div className="footer-spacer">
        <div className="vspacer4" />
        <div className="vspacer4" />
      </div>

      <LeftSideContent />
      <BottomContent />
    </>
  );
}

function BottomContent() {
  return (
    <>
      <div className="footer main-footer-container main-margin">
        <div className="container bottom-content fixWithGrid col3">
          <div>
            <h5>OUR ADDRESS</h5>
            <p>
              {" "}
              H V &amp; Co,
              <br />
              Shop 1, <br />
              In Front of Jain Balasharam,
              <br />
              Near Gandhi Statue,
              <br />
              Mahuva - 364290,
              <br />
              Gujarat, India <br />
            </p>
          </div>

          <div>
            <h5>OUR CONTACT</h5>
            <p>
              +91-9898869933
              <br />
              +91-9409767676
            </p>
          </div>

          <div>
            <h4 className="social-icons">
              <SvgFacebook />
              <SvgYoutube />
            </h4>
          </div>
        </div>

        <div className="container align-center fix-color">
          <div>
            COPYRIGHT &copy; N-LABS INDIA&nbsp;&nbsp;|&nbsp;&nbsp;
            <a href="/database/media/policies/terms.html">
              Terms &amp; Conditions
            </a>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <a href="/database/media/policies/privacy.html">Privacy Policy</a>
          </div>
        </div>
      </div>
    </>
  );
}

function LeftSideContent() {
  return (
    <>
      <div className="footer f-bg">
        <div className="container">
          <div className="fixWithGrid f-col">
            <div>
              <h3>
                are you ready for a <i>"</i> sound<i>"</i> upgrade?
              </h3>
              <p>
                We are delivering world-className coverage and consistency by
                implementing innovative audio and sound systems to make your
                professional and social events a success. Contact us if you
                would like an expert advice or you’re interested in a product
                demo.{" "}
              </p>
              <div className="rm-sm-space">
                <div className="vspacer4" />
              </div>
              <a href="/products">
                BROWSE CATEGORY <img src={SvgRightArrow} />
              </a>
            </div>
          </div>

          <FooterForm />
        </div>
      </div>
    </>
  );
}

function SvgYoutube() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path
        fill={"white"}
        d="M23,9.71a8.5,8.5,0,0,0-.91-4.13,2.92,2.92,0,0,0-1.72-1A78.36,78.36,0,0,0,12,4.27a78.45,78.45,0,0,0-8.34.3,2.87,2.87,0,0,0-1.46.74c-.9.83-1,2.25-1.1,3.45a48.29,48.29,0,0,0,0,6.48,9.55,9.55,0,0,0,.3,2,3.14,3.14,0,0,0,.71,1.36,2.86,2.86,0,0,0,1.49.78,45.18,45.18,0,0,0,6.5.33c3.5.05,6.57,0,10.2-.28a2.88,2.88,0,0,0,1.53-.78,2.49,2.49,0,0,0,.61-1,10.58,10.58,0,0,0,.52-3.4C23,13.69,23,10.31,23,9.71ZM9.74,14.85V8.66l5.92,3.11C14,12.69,11.81,13.73,9.74,14.85Z"
      />
    </svg>
  );
}

function SvgFacebook() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path
        fill={"white"}
        d="M15.12,5.32H17V2.14A26.11,26.11,0,0,0,14.26,2C11.54,2,9.68,3.66,9.68,6.7V9.32H6.61v3.56H9.68V22h3.68V12.88h3.06l.46-3.56H13.36V7.05C13.36,6,13.64,5.32,15.12,5.32Z"
      />
    </svg>
  );
}

export default Footer;
