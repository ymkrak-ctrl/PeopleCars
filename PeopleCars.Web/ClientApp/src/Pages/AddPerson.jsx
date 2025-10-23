import React from 'react';
import axios from 'axios';
import withRouter from '../withRouter';

class AddPerson extends React.Component {

    state = {
        person: {
            firstName: '',
            lastName: '',
            age: ''
        }
    }

    onTextChange = e => {
        const copy = { ...this.state.person };
        copy[e.target.name] = e.target.value;
        this.setState({ person: copy });
    }

    onSubmitClick = async () => {
    const person = {
        ...this.state.person,
        age: Number(this.state.person.age)  
    };
    await axios.post('/api/home/addperson', person);
    this.props.navigate('/');
}

render() {
    const { firstName, lastName, age } = this.state.person;
    return (
        <div className="row">
            <div className="col-md-6 offset-md-3 card bg-light p-4" style={{ marginTop: 200 }}>
                <input type="text" onChange={this.onTextChange} value={firstName} name='firstName' className="form-control" placeholder="First Name" />
                <br />
                <input type="text" onChange={this.onTextChange} value={lastName} name='lastName' className="form-control" placeholder="Last Name" />
                <br />
                <input type="number" onChange={this.onTextChange} value={age} name='age' className="form-control" placeholder="Age" />
                <br />
                <button onClick={this.onSubmitClick} className="btn btn-primary btn-block">Submit</button>
            </div>
        </div>
    )
}
}

export default withRouter(AddPerson);