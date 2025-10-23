using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PeopleCars.Data;
using PeopleCars.Web.Models;

namespace PeopleCars.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HomeController : ControllerBase
    {
        private string _connectionString;

        public HomeController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [Route("getall")]
        [HttpGet]
        public List<Person> GetAll()
        {
            var repo = new PersonCarRepository(_connectionString);
            return repo.GetPeople();
        }


        [HttpPost]
        [Route("addperson")]
        public void AddPerson(Person p)
        {
            var repo = new PersonCarRepository(_connectionString);
            repo.AddPerson(p);
        }

        [HttpPost]
        [Route("addcar")]
        public void AddCar(AddCarViewModel acvm)
        {
            var repo = new PersonCarRepository(_connectionString);
            repo.AddCarForPerson(acvm.Car, acvm.PersonId);
        }

        [HttpGet]
        [Route("getcars")]
        public List<Car> GetCarsForPerson(int personId)
        {
            var repo = new PersonCarRepository(_connectionString);
            return repo.GetCarsForPerson(personId);
        }

        [HttpPost]
        [Route("deletecars")]
        public void DeleteCars(DeleteCarViewModel dcvm)
        {
            var repo = new PersonCarRepository(_connectionString);
            repo.DeleteCarsForPerson(dcvm.PersonId);
        }

        [HttpGet]
        [Route("getperson")]
        public Person GetPerson(int id)
        {
            var repo = new PersonCarRepository(_connectionString);
            return repo.GetPerson(id);
        }

    }
}
