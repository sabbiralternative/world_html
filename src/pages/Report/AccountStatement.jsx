const AccountStatement = () => {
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
          <div className="report-name">Account Statement</div>{" "}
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
            <label>From</label>{" "}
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
            <label>To</label>{" "}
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
          <div className="form-group">
            <label>Type</label>{" "}
            <select className="form-control">
              <option value={1}>Deposit/Withdraw</option>{" "}
              <option value={2}>Sports</option>{" "}
              <option value={3}>Casino</option>{" "}
              <option value={4}>Third Party</option>{" "}
              <option value={5}>Sport Book</option>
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
            <div id="export_1797495717332">
              <i className="fas fa-file-excel disabled" />
            </div>
          </div>
        </div>{" "}
        <div className="report-table ac-statement table-responsive">
          {/**/}{" "}
          <table className="table table-hover">
            <thead>
              <tr>
                <th className="bet-date">
                  <div>Date</div>
                </th>{" "}
                <th className="text-right bet-user-rate">
                  <div>Sr no</div>
                </th>{" "}
                <th className="text-right bet-amount">
                  <div>Credit</div>
                </th>{" "}
                <th className="text-right bet-amount">
                  <div>Debit</div>
                </th>{" "}
                <th className="text-right bet-amount">
                  <div />
                </th>{" "}
                <th className="bet-remark">
                  <div>Remark</div>
                </th>
              </tr>
            </thead>{" "}
            <tbody>
              <tr className="no-record">
                <td colSpan={6}>no records found</td>
              </tr>
            </tbody>
          </table>
        </div>{" "}
        {/**/} {/**/}
      </div>
    </div>
  );
};

export default AccountStatement;
