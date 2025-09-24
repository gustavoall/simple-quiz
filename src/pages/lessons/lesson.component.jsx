import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class Lesson extends Component {

  constructor(props) {
    super(props)
  }

  render() {
    return (
      <div className="card">
        <div className="card-body">
          <img src={this.props.data.image} width="100%" />
          <p className="my-2 mb-0">{this.props.data.title}</p>
          <Link to={`/lesson/${this.props.data.id}`}>
            <button className="btn btn-primary mt-3">Acessar</button>
          </Link>
        </div>
      </div>
    )
  }

}