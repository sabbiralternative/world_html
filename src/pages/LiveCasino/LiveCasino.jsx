import Header from "../../components/ui/Header/Header";
import TopHeader from "../../components/ui/Header/TopHeader";

const LiveCasino = () => {
  return (
    <div className="wrapper">
      <TopHeader />

      <div className="main-container">
        <Header classname="header-casino" />
        <div className="center-main-content report-container">
          <div className="news-box d-none-desktop">
            <div className="news-bar d-none-desktop">
              {/**/}{" "}
              <div className="marquee-wrapper">
                <div
                  className="marquee-content no-marquee"
                  style={{ animationDuration: "0s" }}
                >
                  Play our new Matka Market Casino game and enjoy live draws,
                  instant updates, real-time results, and win big.
                </div>
              </div>{" "}
              <div className="news-title">
                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/speaker.svg" />
              </div>
            </div>{" "}
            {/**/}
          </div>{" "}
          <div className="upcoming-fixure d-none-desktop">
            <div className="fixure-title">Upcoming Fixtures</div>{" "}
            <div className="fixure-box-container">
              <div
                id="carousel2"
                data-ride="carousel"
                data-interval={3000}
                className="carousel vert slide"
              >
                {/**/}
              </div>
            </div>
          </div>{" "}
          <div className="casino-list-container center-container">
            {/**/}{" "}
            <div>
              <div className="report-box casino-box fancy-page">
                <div className="container-fluid container-fluid-5 d-none-mobile">
                  <div className="row row1">
                    <div className="col-md-2">
                      <div className="facncy-provider">
                        <ul className="nav nav-tabs">
                          <li className="nav-item">
                            <a className="nav-link active">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/4.png" />{" "}
                                <span>Our Casino</span>
                              </div>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/19.png" />{" "}
                                <span>Our Virtual</span>
                              </div>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/1.png" />{" "}
                                <span>EZUGI</span>
                              </div>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/5.png" />{" "}
                                <span>Evolution</span>
                              </div>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/43.png" />{" "}
                                <span>Jacktop</span>
                              </div>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/6.png" />{" "}
                                <span>CockFight</span>
                              </div>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/42.png" />{" "}
                                <span>Red Carat</span>
                              </div>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/24.png" />{" "}
                                <span>Creedroomz</span>
                              </div>
                            </a>
                          </li>{" "}
                          <li className="nav-item">
                            <a className="nav-link">
                              <div>
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/holi.png" />{" "}
                                <span>Holi</span>
                              </div>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>{" "}
                    <div className="col-md-10 tab-content">
                      <div className="casino-tabs">
                        <div className="casino-tabs-menu">
                          <a
                            href="javascript:void(0)"
                            className="arrow-tabs arrow-left"
                          >
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/arrow-down.svg" />
                          </a>{" "}
                          <ul id="casino-scroll-tab" className="nav nav-tabs">
                            <li className="nav-item">
                              <a className="nav-link active">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/35.png" />{" "}
                                <span>All Casino</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/31.png" />{" "}
                                <span>Roulette</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/20.png" />{" "}
                                <span>Teenpatti</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/21.png" />{" "}
                                <span>Poker</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/22.png" />{" "}
                                <span>Baccarat</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/23.png" />{" "}
                                <span>Dragon Tiger</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/24.png" />{" "}
                                <span>32 Cards</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/26.png" />{" "}
                                <span>Andar Bahar</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/27.png" />{" "}
                                <span>Lucky 7</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/28.png" />{" "}
                                <span>3 Card Judgement</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/29.png" />{" "}
                                <span>Casino War</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/30.png" />{" "}
                                <span>Worli</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/34.png" />{" "}
                                <span>Sports</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/32.png" />{" "}
                                <span>Bollywood</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/33.png" />{" "}
                                <span>Lottery</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/40.png" />{" "}
                                <span>Queen</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/41.png" />{" "}
                                <span>Race</span>
                              </a>
                            </li>
                            <li className="nav-item">
                              <a className="nav-link">
                                <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/73.png" />{" "}
                                <span>Others</span>
                              </a>
                            </li>{" "}
                            {/**/}
                          </ul>{" "}
                          <a
                            href="javascript:void(0)"
                            className="arrow-tabs arrow-right"
                          >
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/arrow-down.svg" />
                          </a>
                        </div>{" "}
                        <div className="casino-search">
                          <input
                            type="text"
                            placeholder="Search for Casino"
                            className="form-control"
                          />{" "}
                          <div className="search-icon">
                            <i className="fas fa-search" />
                          </div>
                        </div>
                      </div>{" "}
                      <div className="tab-pane active">
                        <div className="casino-banners">
                          <div className="casino-banner-item">
                            <a href="/casino/goal2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/goal2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/worli3" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/worli3.gif"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/dolidana" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/dolidana.gif"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/mogambo" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/mogambo.gif"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="javascript:void(0);">
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen20v1_green.gif")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/lucky5" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/lucky5.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/roulette12" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/roulette12.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/roulette13" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/roulette13.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/roulette11" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/roulette11.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/poison" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/poison.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenunique" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teenunique.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/poisonteenpatti20" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/poison20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/jokerteenpatti120" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/joker120.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/jokerteenpatti20" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/joker20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/jokerteenpatti1" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/joker1.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpattit20c" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen20c.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/bollywoodtable2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/btable2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/our-roulette" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/ourroullete.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/superover3" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/superover3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/goal" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/goal.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/ab4" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/ab4.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/lucky15" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/lucky15.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/superover2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/superover2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpatti41" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen41.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpatti42" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen42.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/sicbo2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/sicbo2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/instantteenpatti3" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen33.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/sicbo" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/sicbo.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/ball_by_ball" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/ballbyball.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/instantteenpatti2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen32.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpattioneday" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpattit20" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpattitest" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen9.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpattiopen" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen8.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/pokeroneday" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/poker.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/pokert20" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/poker20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/poker6player" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/poker6.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/baccarat" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/baccarat.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/baccarat2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/baccarat2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/dragontigert20" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/dt20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/dragontigeroneday" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/dt6.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/dragontigerliont20" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/dtl20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/dragontigert202" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/dt202.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/card32-A" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/card32.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/card32-B" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/card32eu.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/andarbahar" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/ab20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/andarbahar2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/abj.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/lucky7" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/lucky7.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/lucky7eu" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/lucky7eu.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/3cardsjudgement" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/3cardj.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/worli" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/worli.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/instantworli" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/worli2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/aaa" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/aaa.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/bollywoodtable" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/btable.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/lottery" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/lottcard.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/5fivecricket" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/cricketv3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/cricket-match-2020" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/cmatch20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpatti2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen6.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/queen" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/queen.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/race20" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/race20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/lucky7eu2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/lucky7eu2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/superover" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/superover.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/trap" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/trap.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpatti2cards" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/patti2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/29cardbaccarat" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teensin.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenmuf" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teenmuf.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/raceto17" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/race17.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/teenpattit20b" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen20b.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/trio" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/trio.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/notenum" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/notenum.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/1card2020" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen120.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/1card1day" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen1.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/ab3" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/ab3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/aaa2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/aaa2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/race2" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/race2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/instantteenpatti" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/teen3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/dum10" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/dum10.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/}
                          <div className="casino-banner-item">
                            <a href="/casino/1cardmeter" className>
                              <div
                                style={{
                                  backgroundSize: "cover",
                                  backgroundPosition: "center center",
                                  paddingTop: "53.33%",
                                  backgroundImage:
                                    'url("https://cdn.926assets.com/w-casino-icons/lc/cmeter1.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                                }}
                              />
                            </a>
                          </div>{" "}
                          {/**/} {/**/} {/**/} {/**/} {/**/}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="d-none-desktop">
                  <div className="facncy-provider">
                    <div className="fancy-provider-title">
                      <a>
                        <span>Providers</span> <span />
                      </a>
                    </div>{" "}
                    <ul className="nav nav-tabs">
                      <li className="nav-item">
                        <a className="nav-link active">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/4.png" />{" "}
                            <span>Our Casino</span>
                          </div>
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/19.png" />{" "}
                            <span>Our Virtual</span>
                          </div>
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/1.png" />{" "}
                            <span>EZUGI</span>
                          </div>
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/5.png" />{" "}
                            <span>Evolution</span>
                          </div>
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/43.png" />{" "}
                            <span>Jacktop</span>
                          </div>
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/6.png" />{" "}
                            <span>CockFight</span>
                          </div>
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/42.png" />{" "}
                            <span>Red Carat</span>
                          </div>
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/24.png" />{" "}
                            <span>Creedroomz</span>
                          </div>
                        </a>
                      </li>{" "}
                      <li className="nav-item">
                        <a className="nav-link">
                          <div>
                            <img src="https://cdn.926assets.com/wver/v242/static/front/img/icons/holi.png" />{" "}
                            <span>Holi</span>
                          </div>
                        </a>
                      </li>
                    </ul>
                  </div>{" "}
                  <div id="casinoListTarget" className="fancy-provider-list">
                    <div className="fancy-provider-title">
                      <a>
                        <span>Our Casino</span>{" "}
                        <div className="casino-search">
                          <input
                            type="text"
                            placeholder="Search for Casino"
                            className="form-control"
                          />{" "}
                          <div className="search-icon">
                            <i className="fas fa-search" />
                          </div>
                        </div>
                      </a>
                    </div>{" "}
                    <div className="casino-tabs">
                      <div className="casino-tabs-menu">
                        <ul className="nav nav-tabs">
                          <li className="nav-item">
                            <a className="nav-link active">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/35.png" />{" "}
                              <span>All Casino</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/31.png" />{" "}
                              <span>Roulette</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/20.png" />{" "}
                              <span>Teenpatti</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/21.png" />{" "}
                              <span>Poker</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/22.png" />{" "}
                              <span>Baccarat</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/23.png" />{" "}
                              <span>Dragon Tiger</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/24.png" />{" "}
                              <span>32 Cards</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/26.png" />{" "}
                              <span>Andar Bahar</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/27.png" />{" "}
                              <span>Lucky 7</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/28.png" />{" "}
                              <span>3 Card Judgement</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/29.png" />{" "}
                              <span>Casino War</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/30.png" />{" "}
                              <span>Worli</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/34.png" />{" "}
                              <span>Sports</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/32.png" />{" "}
                              <span>Bollywood</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/33.png" />{" "}
                              <span>Lottery</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/40.png" />{" "}
                              <span>Queen</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/41.png" />{" "}
                              <span>Race</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a className="nav-link">
                              <img src="https://cdn.926assets.com/wver/v242/static/front/img/casino-tab-icons/4/73.png" />{" "}
                              <span>Others</span>
                            </a>
                          </li>{" "}
                          {/**/}
                        </ul>
                      </div>
                    </div>{" "}
                    <div className="casino-banners-fancy all">
                      <div className="casino-banner-item">
                        <a href="/casino/goal2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/goal2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/worli3" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/worli3.gif"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/dolidana" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/dolidana.gif"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/mogambo" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/mogambo.gif"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="javascript:void(0);">
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen20v1_green.gif")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/lucky5" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/lucky5.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/roulette12" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/roulette12.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/roulette13" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/roulette13.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/roulette11" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/roulette11.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/poison" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/poison.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenunique" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teenunique.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/poisonteenpatti20" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/poison20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/jokerteenpatti120" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/joker120.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/jokerteenpatti20" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/joker20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/jokerteenpatti1" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/joker1.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpattit20c" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen20c.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/bollywoodtable2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/btable2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/our-roulette" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/ourroullete.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/superover3" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/superover3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/goal" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/goal.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/ab4" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/ab4.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/lucky15" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/lucky15.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/superover2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/superover2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpatti41" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen41.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpatti42" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen42.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/sicbo2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/sicbo2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/instantteenpatti3" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen33.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/sicbo" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/sicbo.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/ball_by_ball" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/ballbyball.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/instantteenpatti2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen32.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpattioneday" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpattit20" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpattitest" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen9.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpattiopen" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen8.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/pokeroneday" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/poker.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/pokert20" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/poker20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/poker6player" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/poker6.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/baccarat" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/baccarat.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/baccarat2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/baccarat2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/dragontigert20" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/dt20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/dragontigeroneday" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/dt6.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/dragontigerliont20" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/dtl20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/dragontigert202" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/dt202.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/card32-A" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/card32.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/card32-B" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/card32eu.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/andarbahar" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/ab20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/andarbahar2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/abj.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/lucky7" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/lucky7.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/lucky7eu" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/lucky7eu.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/3cardsjudgement" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/3cardj.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/worli" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/worli.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/instantworli" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/worli2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/aaa" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/aaa.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/bollywoodtable" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/btable.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/lottery" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/lottcard.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/5fivecricket" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/cricketv3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/cricket-match-2020" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/cmatch20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpatti2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen6.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/queen" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/queen.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/race20" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/race20.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/lucky7eu2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/lucky7eu2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/superover" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/superover.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/trap" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/trap.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpatti2cards" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/patti2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/29cardbaccarat" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teensin.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenmuf" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teenmuf.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/raceto17" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/race17.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/teenpattit20b" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen20b.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/trio" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/trio.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/notenum" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/notenum.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/1card2020" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen120.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/1card1day" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen1.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/ab3" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/ab3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/aaa2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/aaa2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/race2" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/race2.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/instantteenpatti" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/teen3.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/dum10" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/dum10.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/}
                      <div className="casino-banner-item">
                        <a href="/casino/1cardmeter" className>
                          <div
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center center",
                              paddingTop: "53.33%",
                              backgroundImage:
                                'url("https://cdn.926assets.com/w-casino-icons/lc/cmeter1.jpg"), url("https://cdn.926assets.com/wver/v242/static/front/img/casino/default-2.jpeg")',
                            }}
                          />
                        </a>
                      </div>{" "}
                      {/**/} {/**/} {/**/} {/**/} {/**/}
                    </div>
                  </div>
                </div>{" "}
                {/**/}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCasino;
