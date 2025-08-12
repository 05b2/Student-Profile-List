 import './App.css';
import ProfileList from './ProfileList';

const studentList = [
  {
    name: "Akalya",
    image:'https://st5.depositphotos.com/91564944/78228/i/450/depositphotos_782284884-stock-photo-cartoon-happy-vampire-girl-face.jpg',
    age: 20,
    bloodGroup: "O+",
    college: "ABC College",
    department: "Computer Science"
  },
  {
    name: "Divya Sharma",
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQx5UCOubL2BNHVUK-J7e7pOcS3-eRqkol5dAEMKJcQyj5NPBniE3FRSNaYRKIDPE3ygA&usqp=CAU',
    age: 21,
    bloodGroup: "B+",
    college: "XYZ College",
    department: "Electronics"
  },
  {
    name: "Rakavi",
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWPHg_a5dg8DhLwrxX0-NUsBEvy-ANkn9z5gWfduZcep8v03-zPjkBAgEgHO-MCW58T1A&usqp=CAU',
    age: 19,
    bloodGroup: "A-",
    college: "LMN College",
    department: "Mechanical"
  },
  {
    name: "Raji",
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP7kMrbc4_9G1wj0I7LIFVoCMp7ily338h1A&s',
    age: 19,
    bloodGroup: "A-",
    college: "LMN College",
    department: "Mechanical"
  },
  {
    name: "Amulya",
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLv5OuTnCHg-Pfwnsxfr7Dsme8crVXbl7vzx2ObobxsTJ3sKCXP1jGBmqgxClfNBSZOkA&usqp=CAU',
    age: 19,
    bloodGroup: "A-",
    college: "LMN College",
    department: "Mechanical"
  },
  {
    name: "Pavi",
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvrzUW3DduA9XgePLJDrIlHj1tsz8T440ssAkbrl49Nz1rp0q5kqU0janyrFzSa_HdExY&usqp=CAU',
    bloodGroup: "A-",
    college: "LMN College",
    department: "Mechanical"
  }

  
];


function App() {
  return (
    <div className='App'>
      <h1>Student Profile List</h1>
      <div className='card-container'>
        {studentList.map((student, index) => (
          <ProfileList key={index} student={student} />
        ))}
      </div>
    </div>
  );
}

export default App;
