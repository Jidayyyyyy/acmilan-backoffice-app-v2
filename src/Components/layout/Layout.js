/*eslint-disable no-unused-vars*/
import React, { Component } from "react";
import { Route, Switch, Redirect, withRouter } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import { connect } from "react-redux";

import CSSModules from "react-css-modules";

import Header from "../header/Header";
import Menu from "../menu/Menu";

import Login from "../login/Login";
import Fotofan from "../fotofan/Fotofan";
import ManOfTheMatch from "../manOfTheMatch/ManOfTheMatch";
import MapPOIs from "../map_pois/MapPOIs";
import CustomerFeedback from "../customer_feedback/CustomerFeedback";
import TriviaQuizz from "../trivia_quizz/TriviaQuizz";
import Parkings from "../parkings/Parkings";
import InformationOffers from "../informationOffers/InformationOffers";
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
                    {/* <Route
                      exact
                      path="/fotofan"
                      render={({ match }) => <Fotofan match={match} />}
                    /> */}
                    {/* <Route exact path="/info-and-offers" render={({ match }) => (
                      <InformationOffers match={match} />
                    )} />
                    <Route exact path="/parking-management" render={({ match }) => (
                      <Parkings match={match} />
                    )} />
                    <Route exact path="/customer-feedback" render={({ match }) => (
                      <CustomerFeedback match={match} />
                    )} />
                    <Route exact path="/map-pois" render={({ match }) => (
                      <MapPOIs match={match} />
                    )} />
                    <Route path="/trivia-quizz" render={({ match }) => (
                      <TriviaQuizz match={match} />
                    )} />
                    */}
                    <Route render={({ match }) => <NoMatch match={match} />} />
                  </Switch>
                ) : (
                  <Switch>
                    <Redirect exact from="/" to="/login" />
                    <Redirect from="/motm" to="/login" />
                    {/* <Redirect from="/fotofan" to="/login" /> */}
                    {/* <Redirect from="/info-and-offers" to="/login" />
                    <Redirect from="/parking-management" to="/login" />
                    <Redirect from="/customer-feedback" to="/login" />
                    <Redirect from="/map-pois" to="/login" />
                    <Redirect from="/trivia-quizz" to="/login" />
                    */}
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
