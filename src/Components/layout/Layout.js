/*eslint-disable no-unused-vars*/
import React, { Component } from "react";
import { Route, Switch, Redirect, withRouter } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import { connect } from "react-redux";

import CSSModules from "react-css-modules";

import Header from "../header/Header";
import Menu from "../menu/Menu";

import Login from "../login/Login";
import ManOfTheMatch from "../manOfTheMatch/ManOfTheMatch";
import NoMatch from "../no_match/NoMatch";

import styles from "./Layout.css";

class Layout extends Component {
  render() {
    return (
      <div styleName="container">
        {this.props.haveToken ? <Menu /> : null}
        <Header login={this.props.haveToken} />
        <div styleName={this.props.haveToken ? "content" : "content logout"}>
          <Container>
            <Row>
              <Col xs="12">
                {this.props.haveToken ? (
                  <Switch>
                    <Redirect exact from="/" to="/motm" />
                    <Redirect exact from="/login" to="/motm" />
                    <Route
                      exact
                      path="/motm"
                      render={({ match }) => <ManOfTheMatch match={match} />}
                    />

                    <Route render={({ match }) => <NoMatch match={match} />} />
                  </Switch>
                ) : (
                  <Switch>
                    <Redirect exact from="/" to="/login" />
                    <Redirect from="/motm" to="/login" />
                    <Route
                      exact
                      path="/login"
                      render={({ match }) => <Login match={match} />}
                    />
                    <Route render={({ match }) => <NoMatch match={match} />} />
                  </Switch>
                )}
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    haveToken: state.login.haveToken,
  };
};

export default withRouter(
  connect(
    mapStateToProps,
    null
  )(
    CSSModules(Layout, styles, {
      allowMultiple: true,
      handleNotFoundStyleName: "log",
    })
  )
);
