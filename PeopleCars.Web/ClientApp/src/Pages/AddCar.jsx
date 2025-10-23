import React from 'react';
import axios from 'axios';
import withRouter from '../withRouter';

class AddCar extends React.Component {

    state = {
    car: {
        make: '',
        model: '',
        year: ''
    },
    personId: this.props.params.id,
    person: {
        firstName: '',
        lastName: ''
    }
}
    componentDidMount = async () => {
        const { data } = await axios.get(`/api/home/getperson?id=${this.props.params.id}`);
        this.setState({ person: data });
    }

    onTextChange = e => {
        const copy = { ...this.state.car };
        copy[e.target.name] = e.target.value;
        this.setState({ car: copy});
    }

    onSubmitClick = async () => {
    await axios.post('/api/home/addcar', {
        car: this.state.car,
        personId: this.state.personId
    });
    this.props.navigate('/');
}

    render() {
        const { make, model, year } = this.state.car;
        return (
            <div className="row">
                <h1> Add car for {this.state.person.firstName} {this.state.person.lastName}</h1>
                <div className="col-md-6 offset-md-3 card bg-light p-4" style={{ marginTop: 200 }}>
                    <input type="text" onChange={this.onTextChange} value={make} name='make' className="form-control" placeholder="Make" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={model} name='model' className="form-control" placeholder="Model" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={year} name='year' className="form-control" placeholder="Year" />
                    <br />
                    <button onClick={this.onSubmitClick} className="btn btn-primary btn-block">Submit</button>
                </div>
            </div>
        )
    }
}
export default withRouter(AddCar);