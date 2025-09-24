import React, { Component } from "react";
import Swal from "sweetalert2";

import './alternative.scss'

export default class Alternative extends Component {

  constructor(props) {
    super(props)
    this.alternative = this.props.data
    this.state = {
      completed: false
    }
  }

  handleClick() {
    if (this.alternative.correct) {
      Swal.fire({
        title: 'ACERTOU',
        icon: 'success',
        text: 'Miseravi!'
      })
    } else {
      Swal.fire({
        title: 'ERROU',
        icon: 'error',
        text: 'Como você é burro!'
      })
    }

    this.setState({ completed: true })
  }

  render() {
    return (
      <button
        onClick={() => this.handleClick()}
        className="btn btn-primary d-block">
        {this.alternative.content}
      </button>
    )
  }

}