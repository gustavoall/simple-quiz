import React, { Component } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

import data from "../../../data/database.json"
import './internalLesson.scss'
import Question from "../question/question.component"

class InternalLesson extends Component {

  constructor(props) {
    super(props)
    this.getLessonById()
  }

  getLessonById() {
    this.lesson = data.lessons.find(x => x.id === Number(this.props.id))
  }

  render() {
    return (
      <section>
        <header className="header" style={{
          backgroundImage: `url(${this.lesson.image})`
        }}></header>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1 className="pt-4 mb-2">{this.lesson.title}</h1>
              <p>{this.lesson.description}</p>
              <Link to="/">
                <button className="btn btn-primary">Voltar</button>
              </Link>
            </div>
          </div>
          <div className="row mt-4">
            <div className="col-lg-12">
              {
                this.lesson.questions.map((item, index) => {
                  return <Question data={item} key={index} />
                })
              }
            </div>
          </div>
        </div>
      </section>
    )
  }

}

export default function InternalLessonWrapper() {
  const { id } = useParams()
  return <InternalLesson id={id} />
}