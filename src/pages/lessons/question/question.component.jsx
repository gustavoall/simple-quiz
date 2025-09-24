import React, { Component } from "react";

import Alternative from "./alternative/alternative.component";

export default class Question extends Component {

  constructor(props) {
    super(props)
    this.question = this.props.data
  }

  render() {
    return (
      <section>
        <h3>{this.question.title}</h3>
        <p>{this.question.description}</p>
        <hr />
        <div className="alternative-group">
          {
            this.question.alternatives.map((item, index) => {
              return <Alternative key={index} data={item} />
            })
          }
        </div>
      </section>
    )
  }

}