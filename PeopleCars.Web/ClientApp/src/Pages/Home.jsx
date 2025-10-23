import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import axios from 'axios'
import { Link } from 'react-router-dom';
import PersonRow from '../PersonRow';


class Home extends React.Component {
    
    state = {
        people: [],
        filteredPeople: [],
        searchValue: ''
    };

    componentDidMount = () => {
        this.refreshPeople();
    };

    refreshPeople = async () => {
        const { data } = await axios.get('/api/home/getall');
        this.setState({ people: data, filteredPeople: data });
    };

    onTextChange = e => {
        const value = e.target.value.toLowerCase();
        this.setState({
            searchValue: value,
            filteredPeople: this.state.people.filter(p =>
                `${p.firstName} ${p.lastName}`.toLowerCase().includes(value)
            )
        });
    };

    onClearClick = () => {
        this.setState({
            searchValue: '',
            filteredPeople: this.state.people
        });
    };

      render() {
        return (
            <div className="container" style={{ marginTop: '60px' }}>
                <div style={{ backgroundColor: 'white', minHeight: '1000px', paddingTop: '10px' }}>
                    
                    <div className="row mb-3">
                        <div className="col-md-10">
                            <input
                                type="text"
                                onChange={this.onTextChange}
                                value={this.state.searchValue}
                                className="form-control form-control-lg"
                                placeholder="Search by name..."
                            />
                        </div>
                        <div className="col-md-2">
                            <button onClick={this.onClearClick} className="btn btn-dark btn-lg w-100">
                                Clear
                            </button>
                        </div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-md-12">
                            <Link to="/add-person">
                                <button className="btn btn-primary btn-lg w-100">
                                    Add Person
                                </button>
                            </Link>
                        </div>
                    </div>

                    <table className="table table-hover table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Age</th>
                                <th>Car Count</th>
                                <th>Add Car</th>
                                <th>Delete Cars</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.filteredPeople.map(p => (
                                <PersonRow
                                    key={p.id}
                                    person={p}
                                    carCount={p.cars.length}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }
}

export default Home;