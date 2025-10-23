import React from 'react';
import withRouter from '../withRouter';
import axios from 'axios';
import CarRow from '../CarRow';
import { Link } from 'react-router-dom';


class DeleteCars extends React.Component {

    state = {
        cars: []
    };

    componentDidMount = async () => {
        const { data } = await axios.get(`/api/home/getcars?personId=${this.props.params.id}`);
        this.setState({ cars: data });
    };

   deleteCars = async () => {
    await axios.post('/api/home/deletecars', { personId: this.props.params.id });
    this.props.navigate('/');
}

    render() {
         
        return (<div className="container" style={{marginTop: '60px'}}>
            <div style={{ backgroundColor: 'white', minHeight: '1000px', paddingTop: '15px' }}>
                <div className="row">
                    
                </div>
                <div className="row mt-5">
                    <div className="col-md-12">
                        <table className="table table-hover table-striped table-bordered">
                            <thead>
                                <tr>
                                    <th>Make</th>
                                    <th>Model</th>
                                    <th>Year</th>
                                   
                                </tr>
                            </thead>
                            <tbody>
                                {this.state.cars.map(c => <CarRow key={c.id} car={c} />)}

                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <h3>Are you sure you want to delete?</h3>
                    </div>
                    <div className="col-md-6" style={{ marginTop: '15px', textDecoration: 'none' }}>
                         <Link to='/'>
                            <button className="btn btn-primary btn-lg w-100">No</button>
                         </Link>
                    </div>
                    <div className="col-md-6" style={{ marginTop: '15px' }} >
                        
                            <button onClick={this.deleteCars} className="btn btn-danger btn-lg w-100">Yes</button> 
                    </div>
                </div>
            </div>
        </div>
       )
    }
}
export default withRouter(DeleteCars);