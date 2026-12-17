const CasinoResult = () => {
  return (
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
      <div className="report-box">
        <div className="report-title">
          <div className="report-name">Casino Results</div>{" "}
          <div className="report-search search-box">
            <div className="form-group mb-0">
              <input
                type="text"
                placeholder="Search"
                className="form-control"
              />{" "}
              <img
                src="https://cdn.926assets.com/wver/v242/static/front/img/search.svg"
                className="search-icon"
              />
            </div>
          </div>
        </div>{" "}
        <div className="report-form">
          <div className="form-group from-date">
            <label>Date</label>{" "}
            <div className="mx-datepicker">
              <div className="mx-input-wrapper">
                <input
                  name="date"
                  type="text"
                  autoComplete="off"
                  placeholder
                  className="mx-input"
                />
                <i className="mx-icon-calendar">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1024 1024"
                    width="1em"
                    height="1em"
                  >
                    <path d="M940.218182 107.054545h-209.454546V46.545455h-65.163636v60.50909H363.054545V46.545455H297.890909v60.50909H83.781818c-18.618182 0-32.581818 13.963636-32.581818 32.581819v805.236363c0 18.618182 13.963636 32.581818 32.581818 32.581818h861.090909c18.618182 0 32.581818-13.963636 32.581818-32.581818V139.636364c-4.654545-18.618182-18.618182-32.581818-37.236363-32.581819zM297.890909 172.218182V232.727273h65.163636V172.218182h307.2V232.727273h65.163637V172.218182h176.872727v204.8H116.363636V172.218182h181.527273zM116.363636 912.290909V442.181818h795.927273v470.109091H116.363636z" />
                  </svg>
                </i>
              </div>
            </div>
          </div>{" "}
          <div className="form-group to-date">
            <label>Type</label>{" "}
            <select className="form-control">
              <option value>Select Type</option>{" "}
              <option value="teen">Teenpatti 1-day</option>
              <option value="poker">Poker 1-Day</option>
              <option value="3cardj">3 Cards Judgement</option>
              <option value="aaa">Amar Akbar Anthony</option>
              <option value="ab20">Andar Bahar</option>
              <option value="abj">Andar Bahar 2</option>
              <option value="baccarat">Baccarat</option>
              <option value="baccarat2">Baccarat 2</option>
              <option value="btable">Bollywood Casino</option>
              <option value="card32">32 Cards A</option>
              <option value="card32eu">32 Cards B</option>
              <option value="cmatch20">Cricket Match 20-20</option>
              <option value="cmeter">Casino Meter</option>
              <option value="cricketv">Cricket V</option>
              <option value="cricketv2">Cricket V2</option>
              <option value="cricketv3">5Five Cricket</option>
              <option value="dt20">20-20 Dragon Tiger</option>
              <option value="dt202">20-20 Dragon Tiger 2</option>
              <option value="dt6">1 Day Dragon Tiger</option>
              <option value="dtl20">20-20 D T L</option>
              <option value="lottcard">Lottery</option>
              <option value="lucky7">Lucky 7 - A</option>
              <option value="lucky7eu">Lucky 7 - B</option>
              <option value="poker20">20-20 Poker</option>
              <option value="poker6">Poker 6 Players</option>
              <option value="teen20">20-20 Teenpatti</option>
              <option value="teen8">Teenpatti Open</option>
              <option value="teen9">Teenpatti Test</option>
              <option value="war">Casino War</option>
              <option value="worli">Worli Matka</option>
              <option value="worli2">Instant Worli</option>
              <option value="teen6">Teenpatti - 2.0</option>
              <option value="queen">Queen</option>
              <option value="race20">Race20</option>
              <option value="lucky7eu2">Lucky 7 - C</option>
              <option value="superover">Super Over</option>
              <option value="trap">The Trap</option>
              <option value="patti2">2 Cards Teenpatti</option>
              <option value="teensin">29Card Baccarat</option>
              <option value="teenmuf">Muflis Teenpatti</option>
              <option value="race17">Race to 17</option>
              <option value="teen20b">20-20 Teenpatti B</option>
              <option value="trio">Trio</option>
              <option value="notenum">Note Number</option>
              <option value="teen2024">Teen 20 24</option>
              <option value="kbc">K.B.C</option>
              <option value="teen120">1 CARD 20-20</option>
              <option value="teen1">1 CARD ONE-DAY</option>
              <option value="vteen20">V-20-20 Teenpatti</option>
              <option value="vteen">V-Teenpatti 1-day</option>
              <option value="vdt6">V-1 Day Dragon Tiger</option>
              <option value="vdt20">V-20-20 Dragon Tiger</option>
              <option value="vlucky7">V-Lucky 7 - A</option>
              <option value="vrace17">V-Race to 17</option>
              <option value="vteenmuf">V-Muflis Teenpatti</option>
              <option value="vaaa">V-Amar Akbar Anthony</option>
              <option value="vbtable">V-Bollywood Casino</option>
              <option value="vbaccarat">V-Baccarat</option>
              <option value="vtrio">V-Trio</option>
              <option value="vtrap">V-The Trap</option>
              <option value="ab3">ANDAR BAHAR 50 CARDS</option>
              <option value="vdtl20">V-20-20 D T L</option>
              <option value="aaa2">Amar Akbar Anthony 2</option>
              <option value="vivo">Vivo Gaming</option>
              <option value="snakes-and-ladders">snakes and ladders</option>
              <option value="roulette">roulette</option>
              <option value="race2">Race to 2nd</option>
              <option value="teen3">Instant Teenpatti</option>
              <option value="ballbyball">Ball By Ball</option>
              <option value="teen33">Instant Teenpatti 3.0</option>
              <option value="sicbo2">Sic Bo 2</option>
              <option value="teen41">Queen Top Open Teenpatti</option>
              <option value="teen42">Jack Top Open Teenpatti</option>
              <option value="lucky15">Lucky 15</option>
            </select>
          </div>{" "}
          <button className="btn btn-primary">Submit</button>
        </div>{" "}
        <div className="report-page-count">
          <div className="form-group mb-0">
            <label>Show</label>{" "}
            <select className="form-control">
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
              <option value={300}>300</option>
              <option value={400}>400</option>
              <option value={500}>500</option>
            </select>{" "}
            <label>Entries</label>
          </div>{" "}
          <div className="file-icons">
            <div>
              <i className="fas fa-file-pdf disabled" />
            </div>{" "}
            <div id="export_1797496199958">
              <i className="fas fa-file-excel disabled" />
            </div>
          </div>
        </div>{" "}
        <div className="report-table d-none-mobile">
          {/**/}{" "}
          <table className="table table-hover">
            <thead>
              <tr>
                <th className="bet-amount">
                  <div>Round ID</div>
                </th>{" "}
                <th className="bet-remark">
                  <div>Winner</div>
                </th>
              </tr>
            </thead>{" "}
            <tbody>
              <tr className="no-record">
                <td colSpan={2}>no records found</td>
              </tr>
            </tbody>
          </table>
        </div>{" "}
        <div className="report-table d-none-desktop">
          {/**/} <div className="report-row no-record">no records found</div>
        </div>{" "}
        {/**/} {/**/}
      </div>
    </div>
  );
};

export default CasinoResult;
