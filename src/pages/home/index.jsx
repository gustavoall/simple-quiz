import React, { Component } from "react";

import Lesson from "../lessons/lesson.component";

import data from "../../data/database.json"

export default class Home extends Component {

  constructor(props) {
    super(props)
  }

  render() {
    return (
      <section>
        <div className="container py-3">
          <h1>Quiz</h1>
          <hr />
          <div className="row">
            {
              data.lessons.map((lesson, index) => {
                return (
                  <div className="col-lg-4 my-3" key={index}>
                    <Lesson data={lesson} />
                  </div>
                )
              })
            }
          </div>
        </div>
      </section>
    )
  }

}