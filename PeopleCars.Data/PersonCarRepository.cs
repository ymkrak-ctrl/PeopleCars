using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PeopleCars.Data
{
    public class PersonCarRepository
    {
        private readonly string _connectionString;
        public PersonCarRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<Person> GetPeople()
        {
            using var ctx = new PeopleCarsDataContext(_connectionString);
            return ctx.People.Include(p => p.Cars).ToList();
        }

        public void AddPerson(Person person)
        {
            using var ctx = new PeopleCarsDataContext(_connectionString);
            ctx.People.Add(person);
            ctx.SaveChanges();
        }

        public void AddCarForPerson(Car car, int personId)
        {
            using var ctx = new PeopleCarsDataContext(_connectionString);
            var person = ctx.People.FirstOrDefault(p => p.Id == personId);
            person.Cars.Add(car);
            ctx.SaveChanges();
        }

        public void DeleteCarsForPerson(int personId)
        {
            using var ctx = new PeopleCarsDataContext(_connectionString);
            ctx.Cars.RemoveRange(ctx.Cars.Where(c => c.PersonId == personId));
            ctx.SaveChanges();
        }

        public List<Car> GetCarsForPerson(int personId)
        {
            using var ctx = new PeopleCarsDataContext(_connectionString);
            return ctx.Cars.Where(c => c.PersonId == personId).ToList();
        }

        public Person GetPerson(int id)
        {
            using var ctx = new PeopleCarsDataContext(_connectionString);
            return ctx.People.FirstOrDefault(p => p.Id == id);
        }
    }
}
