import { useState } from "react";
import Login from "../../components/modals/Login/Login";
import { useNavigate } from "react-router-dom";

const LogoutHome = () => {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);

  const handleDemoLogin = () => {
    sessionStorage.setItem("demo", "true");
    navigate("/");
  };
  return (
    <div className="wrapper home-new">
      {showLogin && <Login setShowLogin={setShowLogin} />}
      <div className="home-new-header container-fluid container-fluid-5">
        <div className="row row5">
          <div className="col-4 col-md-2">
            <div className="home-new-logo">
              <img
                src="https://sitethemedata.com/sitethemes/goexch777.com/front/logo.png"
                alt="logo"
              />
            </div>
          </div>
          <div className="col-8 col-md-10">
            <div className="home-new-header-bottom">
              <nav className="navbar navbar-expand-sm justify-content-center" />
              <div className="d-flex align-items-center">
                <div className="setting-box-container d-none-mobile">
                  <div
                    data-toggle="collapse"
                    data-target="#settings-toggle"
                    className="setting-icon"
                  >
                    <i className="fas fa-cog" />
                  </div>
                  <div id="settings-toggle" className="collapse setting-box">
                    <div>
                      <h4>Theme</h4>
                      <div
                        id="select-theme"
                        className="collapse show setting-sub-box"
                      >
                        <div className="switch-theme">
                          <div className="selected">
                            <span>Dark</span>
                            <i className="fas fa-moon ml-2" />
                          </div>
                          <div className>
                            <span>Light</span>
                            <i className="fas fa-sun ml-2" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4>Language</h4>
                      <div
                        id="select-language"
                        className="collapse show setting-sub-box"
                      >
                        <div className="language-list">
                          <div className="selected">English</div>
                          <div className>मराठी</div>
                          <div className>ગુજરાતી</div>
                          <div className>தமிழ்</div>
                          <div className>हिंदी</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="login-box">
                  <button
                    onClick={() => setShowLogin(true)}
                    className="btn btn-primary ml-1"
                  >
                    Login
                  </button>
                  <button
                    onClick={handleDemoLogin}
                    className="btn d-none-mobile btn-primary btn-demo ml-1"
                  >
                    Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mobile-switch-theme d-none-desktop">
        <div className="news-bar d-none-desktop">
          <div className="marquee-wrapper">
            <div
              className="marquee-content no-marquee"
              style={{ animationDuration: "0s" }}
            >
              Play our new Matka Market Casino game and enjoy live draws,
              instant updates, real-time results, and win big.
            </div>
          </div>
          <div className="news-title">
            <img
              src="https://cdn.926assets.com/wver/v242/static/front/img/icons/speaker.svg"
              alt="news"
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-demo">
          Demo
        </button>
        <div className="setting-box-container">
          <div
            data-toggle="collapse"
            data-target="#settings-toggle"
            className="setting-icon"
          >
            <i className="fas fa-cog" />
          </div>
          <div id="settings-toggle" className="collapse setting-box">
            <div>
              <h4>Theme</h4>
              <div id="select-theme" className="collapse show setting-sub-box">
                <div className="switch-theme">
                  <div className="selected">
                    <span>Dark</span> <i className="fas fa-moon ml-2" />
                  </div>
                  <div className>
                    <span>Light</span> <i className="fas fa-sun ml-2" />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4>Language</h4>
              <div
                id="select-language"
                className="collapse show setting-sub-box"
              >
                <div className="language-list">
                  <div className="selected">English</div>
                  <div className>मराठी</div>
                  <div className>ગુજરાતી</div>
                  <div className>தமிழ்</div>
                  <div className>हिंदी</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="upcoming-fixure">
        <div className="fixure-title">Upcoming Fixure</div>
        <div
          className="fixure-box-container"
          style={{ width: "calc(100% - 95px)" }}
        >
          <div data-v-307f1144 className="marquee">
            <div data-v-307f1144 className="marquee-inner">
              <div
                data-v-307f1144
                className="marquee-content"
                style={{ transform: "translateX(-87.4px)" }}
              >
                <div data-v-307f1144 className="login-fixture">
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-58" />
                      South Alabama Jaguars - Fresno State Bulldogs
                    </div>
                    <div data-v-307f1144>17/12/2026 06:30:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-15" />
                      Cruzeiro Basquete - Mogi das Cruzes
                    </div>
                    <div data-v-307f1144>17/12/2026 04:30:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-1" />
                      Mineros Potosi v ADB Boliviano
                    </div>
                    <div data-v-307f1144>17/12/2026 05:00:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-65" />
                      Harlow
                    </div>
                    <div data-v-307f1144>17/12/2026 03:09:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-10" />
                      Turfway Park
                    </div>
                    <div data-v-307f1144>17/12/2026 05:25:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-8" />
                      Mihail Trinta - Lubor Sulava
                    </div>
                    <div data-v-307f1144>17/12/2026 03:30:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-2" />
                      Malacarne v E Ribeiro
                    </div>
                    <div data-v-307f1144>17/12/2026 03:30:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-18" />
                      Velez Sarsfield - River Plate
                    </div>
                    <div data-v-307f1144>17/12/2026 03:00:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-4" />
                      Australia v New Zealand
                    </div>
                    <div data-v-307f1144>17/12/2026 06:30:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-15" />
                      Utah Jazz @ Chicago Bulls
                    </div>
                    <div data-v-307f1144>17/12/2026 07:10:00 (UTC+06:00)</div>
                  </div>
                  <div data-v-307f1144 className="fixure-box">
                    <div data-v-307f1144>
                      <i data-v-307f1144 className="d-icon mr-2 icon-1" />
                      Atletico Bucaramanga v Santa Fe
                    </div>
                    <div data-v-307f1144>17/12/2026 06:30:00 (UTC+06:00)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        role="region"
        aria-busy="false"
        className="carousel slide"
        id="__BVID__21"
      >
        <div role="list" className="carousel-inner" id="__BVID__21___BV_inner_">
          <div
            role="listitem"
            className="carousel-item carousal-23"
            aria-current="false"
            aria-posinset={1}
            aria-setsize={8}
            id="__BVID__22"
            aria-hidden="true"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1797446814184.webp")',
            }}
          ></div>
          <div
            role="listitem"
            className="carousel-item carousal-23"
            aria-current="false"
            aria-posinset={2}
            aria-setsize={8}
            id="__BVID__23"
            aria-hidden="true"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1795930084941.webp")',
            }}
          ></div>
          <div
            role="listitem"
            className="carousel-item carousal-23"
            aria-current="false"
            aria-posinset={3}
            aria-setsize={8}
            id="__BVID__24"
            aria-hidden="true"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1797446797786.webp")',
            }}
          ></div>
          <div
            role="listitem"
            className="carousel-item carousal-23"
            aria-current="false"
            aria-posinset={4}
            aria-setsize={8}
            id="__BVID__25"
            aria-hidden="true"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1797446908675.webp")',
            }}
          ></div>
          <div
            role="listitem"
            className="carousel-item carousal-23"
            aria-current="false"
            aria-posinset={5}
            aria-setsize={8}
            id="__BVID__26"
            aria-hidden="true"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1796988562335.webp")',
            }}
          ></div>
          <div
            role="listitem"
            className="carousel-item carousal-23"
            aria-current="false"
            aria-posinset={6}
            aria-setsize={8}
            id="__BVID__27"
            aria-hidden="true"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1797461570059.webp")',
            }}
          ></div>
          <div
            role="listitem"
            className="carousel-item carousal-23"
            aria-current="false"
            aria-posinset={7}
            aria-setsize={8}
            id="__BVID__28"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1797446843598.webp")',
            }}
            aria-hidden="true"
          ></div>
          <div
            role="listitem"
            className="carousel-item carousal-23 active"
            aria-current="true"
            aria-posinset={8}
            aria-setsize={8}
            id="__BVID__29"
            style={{
              background:
                'url("https://sitethemedata.com/sitethemes/common1/front/banners/1797446870784.webp")',
            }}
            aria-hidden="false"
          ></div>
        </div>
        <a
          href="#"
          role="button"
          className="carousel-control-prev"
          aria-controls="__BVID__21___BV_inner_"
        >
          <span aria-hidden="true" className="carousel-control-prev-icon" />
          <span className="sr-only">Previous slide</span>
        </a>
        <a
          href="#"
          role="button"
          className="carousel-control-next"
          aria-controls="__BVID__21___BV_inner_"
        >
          <span aria-hidden="true" className="carousel-control-next-icon" />
          <span className="sr-only">Next slide</span>
        </a>
        <ol
          aria-hidden="true"
          aria-label="Select a slide to display"
          className="carousel-indicators"
          id="__BVID__21___BV_indicators_"
          aria-owns="__BVID__21___BV_inner_"
          style={{ display: "none" }}
        >
          <li
            role="button"
            tabIndex={-1}
            aria-current="false"
            aria-label="Goto slide 1"
            className
            id="__BVID__21___BV_indicator_1_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__22"
          />
          <li
            role="button"
            tabIndex={-1}
            aria-current="false"
            aria-label="Goto slide 2"
            className
            id="__BVID__21___BV_indicator_2_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__23"
          />
          <li
            role="button"
            tabIndex={-1}
            aria-current="false"
            aria-label="Goto slide 3"
            className
            id="__BVID__21___BV_indicator_3_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__24"
          />
          <li
            role="button"
            tabIndex={-1}
            aria-current="false"
            aria-label="Goto slide 4"
            className
            id="__BVID__21___BV_indicator_4_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__25"
          />
          <li
            role="button"
            tabIndex={-1}
            aria-current="false"
            aria-label="Goto slide 5"
            className
            id="__BVID__21___BV_indicator_5_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__26"
          />
          <li
            role="button"
            tabIndex={-1}
            aria-current="false"
            aria-label="Goto slide 6"
            className
            id="__BVID__21___BV_indicator_6_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__27"
          />
          <li
            role="button"
            tabIndex={-1}
            aria-current="false"
            aria-label="Goto slide 7"
            className
            id="__BVID__21___BV_indicator_7_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__28"
          />
          <li
            role="button"
            tabIndex={-1}
            aria-current="true"
            aria-label="Goto slide 8"
            className="active"
            id="__BVID__21___BV_indicator_8_"
            aria-controls="__BVID__21___BV_inner_"
            aria-describedby="__BVID__29"
          />
        </ol>
      </div>
      <h4 className="sport-list-title">Now Trending</h4>
      <section tabIndex={0} className="hooper">
        <div className="hooper-list">
          <ul
            className="hooper-track"
            style={{ transform: "translate(-7508.67px, 0px)" }}
          >
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790001571221.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1795250610812.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934165382.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1795250587362.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934207772.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793871572157.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934233335.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793873869853.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790057041808.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934258170.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793879684069.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790055456776.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874751865.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874782267.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874820092.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790001571221.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1795250610812.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934165382.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1795250587362.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934207772.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793871572157.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934233335.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793873869853.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790057041808.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934258170.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793879684069.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790055456776.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-prev"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874751865.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-active is-current"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874782267.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-active"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874820092.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-clone is-active"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790001571221.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-clone is-active"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1795250610812.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-clone is-active"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934165382.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-clone is-next"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1795250587362.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934207772.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
              aria-hidden="true"
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793871572157.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934233335.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793873869853.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790057041808.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1794934258170.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793879684069.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1790055456776.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874751865.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874782267.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
            <li
              aria-hidden="true"
              className="hooper-slide is-clone"
              style={{ width: "268.167px" }}
            >
              <img
                src="https://sitethemedata.com/sitethemes/common1/front/sidebanners/1793874820092.webp"
                alt="event"
                className="img-fluid pl-1"
              />
            </li>
          </ul>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="hooper-liveregion hooper-sr-only"
          >
            Item 14 of 15
          </div>
        </div>
      </section>
      <div className="w-100">
        <h4 className="sport-list-title">Our Live Casino</h4>
        <div className="casino-banners-list mt-2">
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen.jpg"
                alt="Teenpatti 1-day"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen20.jpg"
                alt="20-20 Teenpatti"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen9.jpg"
                alt="Teenpatti Test"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen8.jpg"
                alt="Teenpatti Open"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/poker.jpg"
                alt="Poker 1-Day"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/poker20.jpg"
                alt="20-20 Poker"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/poker6.jpg"
                alt="Poker 6 Players"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/baccarat.jpg"
                alt="Baccarat"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/baccarat2.jpg"
                alt="Baccarat 2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/dt20.jpg"
                alt="20-20 Dragon Tiger"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/dt6.jpg"
                alt="1 Day Dragon Tiger"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/dtl20.jpg"
                alt="20-20 D T L"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/dt202.jpg"
                alt="20-20 Dragon Tiger 2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/card32.jpg"
                alt="32 Cards A"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/card32eu.jpg"
                alt="32 Cards B"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/ab20.jpg"
                alt="Andar Bahar"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/abj.jpg"
                alt="Andar Bahar 2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/lucky7.jpg"
                alt="Lucky 7 - A"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/lucky7eu.jpg"
                alt="Lucky 7 - B"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/3cardj.jpg"
                alt="3 Cards Judgement"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/worli.jpg"
                alt="Worli Matka"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/worli2.jpg"
                alt="Instant Worli"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/aaa.jpg"
                alt="Amar Akbar Anthony"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/btable.jpg"
                alt="Bollywood Casino"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/lottcard.jpg"
                alt="Lottery"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/cricketv3.jpg"
                alt="5Five Cricket"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/cmatch20.jpg"
                alt="Cricket Match 20-20"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen6.jpg"
                alt="Teenpatti - 2.0"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/queen.jpg"
                alt="Queen"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/race20.jpg"
                alt="Race20"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/lucky7eu2.jpg"
                alt="Lucky 7 - C"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/superover.jpg"
                alt="Super Over"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/trap.jpg"
                alt="The Trap"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/patti2.jpg"
                alt="2 Cards Teenpatti"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teensin.jpg"
                alt="29Card Baccarat"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teenmuf.jpg"
                alt="Muflis Teenpatti"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/race17.jpg"
                alt="Race To 17"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen20b.jpg"
                alt="20-20 Teenpatti B"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/trio.jpg"
                alt="Trio"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/notenum.jpg"
                alt="Note Number"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen120.jpg"
                alt="1 CARD 20-20"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen1.jpg"
                alt="1 CARD ONE-DAY"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/ab3.jpg"
                alt="ANDAR BAHAR 50 cards"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/aaa2.jpg"
                alt="Amar Akbar Anthony 2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/race2.jpg"
                alt="Race to 2nd"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen3.jpg"
                alt="Instant Teenpatti"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/dum10.jpg"
                alt="Dus ka Dum"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/cmeter1.jpg"
                alt="1 Card Meter"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen32.jpg"
                alt="Instant Teenpatti 2.0"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/ballbyball.jpg"
                alt="Ball by Ball"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/sicbo.jpg"
                alt="Sic Bo"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen33.jpg"
                alt="Instant Teenpatti 3.0"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/sicbo2.jpg"
                alt="Sic Bo2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen42.jpg"
                alt="Jack Top Open Teenpatti"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen41.jpg"
                alt="Queen Top Open Teenpatti"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/superover2.jpg"
                alt="Super Over2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/lucky15.jpg"
                alt="Lucky 15"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/ab4.jpg"
                alt="ANDAR BAHAR 150 cards"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/goal.jpg"
                alt="Goal"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/superover3.jpg"
                alt="Mini Superover"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/ourroullete.jpg"
                alt="Unique Roulette"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/btable2.jpg"
                alt="Bollywood Casino 2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen20c.jpg"
                alt="20-20 Teenpatti C"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/joker1.jpg"
                alt="Unlimited Joker Oneday"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/joker20.jpg"
                alt="Teenpatti Joker 20-20"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/joker120.jpg"
                alt="Unlimited Joker 20-20"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/poison20.jpg"
                alt="Teenpatti Poison 20-20"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teenunique.jpg"
                alt="Unique Teenpatti"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/poison.jpg"
                alt="Teenpatti Poison One Day"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/roulette11.jpg"
                alt="VIP Roulette"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/roulette13.jpg"
                alt="Roulette"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/roulette12.jpg"
                alt="Beach Roulette"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/lucky5.jpg"
                alt="Lucky 6"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/teen20v1.gif"
                alt="20-20 Teenpatti VIP1"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/mogambo.gif"
                alt="Mogambo"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/dolidana.gif"
                alt="Dolidana"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/worli3.gif"
                alt="Matka"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
          <div className="casino-banner-item login-hover">
            <a href="javascript:void(0);">
              <img
                src="https://sitethemedata.com/casino_icons/lc/goal2.jpg"
                alt="Goal 2"
                className="img-fluid"
              />
              <div role="button" tabIndex={0}>
                Login
              </div>
            </a>
          </div>
        </div>

        <div className="container-fluid container-fluid-5">
          <div className="row row5"></div>
        </div>
        <h4 className="sport-list-title">Top Winners</h4>
        <div className="top-winners-list-container mt-2">
          <div className="top-winner-list-box-container1">
            <div
              data-v-3d1a4f76
              dir="ltr"
              className="slick-slider slick-initialized"
            >
              <div data-v-3d1a4f76 className="slick-list">
                <div
                  data-v-e4caeaf8
                  data-v-3d1a4f76
                  className="slick-track"
                  style={{
                    opacity: 1,
                    transform: "translate3d(-4180px, 0px, 0px)",
                    width: "39630px",
                    transition: "-webkit-transform 3000ms linear",
                  }}
                >
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-10}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Ko****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 03:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>37,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-9}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Ro****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>29,83,171</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-8}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>JS****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:09</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>23,54,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-7}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>7m****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:14</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>22,35,980</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-6}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>rj****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>20,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-5}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>ma****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 00:12</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>17,59,992</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-4}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>bh****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>16,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-3}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>bA****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>14,29,994</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-2}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>sh****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 10:09</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>13,99,994</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={-1}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Mo****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 00:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>11,99,998</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={0}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Ko****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 03:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>37,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={1}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Ro****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>29,83,171</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={2}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>JS****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:09</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>23,54,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={3}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>7m****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:14</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>22,35,980</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={4}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>rj****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>20,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={5}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>ma****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 00:12</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>17,59,992</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={6}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>bh****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>16,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={7}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>bA****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>14,29,994</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={8}
                    aria-hidden="true"
                    className="slick-slide"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>sh****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 10:09</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>13,99,994</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={9}
                    aria-hidden="false"
                    className="slick-slide slick-active slick-current"
                    style={{ outline: "none" }}
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Mo****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 00:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>11,99,998</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={10}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Ko****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 03:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>37,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={11}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Ro****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>29,83,171</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={12}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>JS****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:09</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>23,54,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={13}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>7m****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:14</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>22,35,980</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={14}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>rj****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 05:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>20,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={15}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>ma****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 00:12</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>17,59,992</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={16}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>bh****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>16,00,000</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={17}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>bA****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 04:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>14,29,994</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={18}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>sh****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 10:09</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>13,99,994</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-v-e4caeaf8
                    tabIndex={-1}
                    data-index={19}
                    aria-hidden="true"
                    className="slick-slide slick-cloned"
                  >
                    <div data-v-e4caeaf8>
                      <div
                        data-v-e4caeaf8
                        tabIndex={-1}
                        className="top-winner-list-box"
                        style={{ width: "100%", display: "inline-block" }}
                      >
                        <div data-v-e4caeaf8 className="w-100 text-center">
                          <img
                            data-v-e4caeaf8
                            src="https://cdn.926assets.com/wver/v242/static/front/img/user-icon.png"
                            alt="user-icon"
                          />
                        </div>
                        <div data-v-e4caeaf8 className="w-100">
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Player</b>
                            </div>
                            <div data-v-e4caeaf8>Mo****</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Time</b>
                            </div>
                            <div data-v-e4caeaf8>19/11/2026 00:08</div>
                          </div>
                          <div data-v-e4caeaf8 className="player-detail">
                            <div data-v-e4caeaf8>
                              <b data-v-e4caeaf8>Win Amount</b>
                            </div>
                            <div data-v-e4caeaf8>11,99,998</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="footer">
        <div className="support">
          <div>
            <div className="w-100 text-center">
              <b>24X7 Support</b>
            </div>
            <div className="text-center w-100"></div>
          </div>
        </div>
        <div className="footer-menu">
          <ul></ul>
        </div>
        <div className="footer-box">
          <div className="footer-top">
            <div className="secure-logo">
              <div>
                <img
                  src="https://cdn.926assets.com/wver/v242/static/front/img/ssl.png"
                  alt="ssl"
                />
              </div>
              <div className="ml-2">
                <b>100% SAFE</b>
                <div>Protected connection and encrypted data</div>
              </div>
            </div>
            <div className="d-inline-block footer-other">
              <a href="javascript:void(0)" role="button">
                <img
                  src="https://cdn.926assets.com/wver/v242/static/front/img/18plus.png"
                  alt="18plus"
                />
              </a>

              <a href="https://www.gamcare.org.uk/" target="_blank">
                <img
                  src="https://cdn.926assets.com/wver/v242/static/front/img/gamecare.png"
                  alt="gamecare"
                />
              </a>
              <a href="https://www.gamblingtherapy.org/en" target="_blank">
                <img
                  src="https://cdn.926assets.com/wver/v242/static/front/img/gt.png"
                  alt="gamblingtherapy"
                />
              </a>
            </div>
          </div>
          <div className="footer-bottom"></div>
        </div>
        <div className="text-center mt-1 w-100 copyright">
          © Copyright 2026. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default LogoutHome;
