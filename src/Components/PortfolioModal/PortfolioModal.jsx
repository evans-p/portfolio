import React from "react";

import SecondaryButton from "../SecondaryButton/SecondaryButton";
import MainButton from "../MainButton/MainButton";

import "./PortfolioModal.css";

class PortfolioModal extends React.Component {
  // A project has either a single `link` or a list of `links` ({ text, url })
  renderLinks() {
    const links =
      this.props.links ??
      (this.props.link ? [{ text: "Preview", url: this.props.link }] : []);

    if (links.length === 0) {
      return null;
    }

    return (
      <div className="links" style={{ marginBottom: "30px" }}>
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MainButton
              text={link.text}
              icon={<i className="bi bi-box-arrow-up-right"></i>}
            />
          </a>
        ))}
      </div>
    );
  }

  render() {
    return (
      <div className="PortfolioModal" ref={this.props.nodeRef}>
        <div className="wrapper">
          <img src={this.props.img} alt={this.props.title} />
          <div className="row">
            <div className="col-8 d-flex flex-column align-items-start">
              <h3>{this.props.title}</h3>
              <ul>
                {this.props.info
                  ? this.props.info.map((el) => {
                      return (
                        <li key={Math.floor(999999999 * Math.random())}>
                          {el[0]}
                          <span className="label">{el[1]}</span>:
                          <span className="value">{el[2]}</span>
                        </li>
                      );
                    })
                  : null}
              </ul>
              {this.renderLinks()}
            </div>
            {this.props.width >= 950 ? (
              <div className="col d-flex justify-content-end">
                <SecondaryButton
                  text="close"
                  icon={<i className="bi bi-x-lg"></i>}
                  marginRight={30}
                  action={this.props.closeModal}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }
}

export default PortfolioModal;
