

function ProfileList({ student }) {
  return (
    <div className='profile-card'>
      <h2>{student.name}</h2>
      <div className='img-container'> <img src={student.image} alt={student.name} /></div>
     
      <p>Age: {student.age}</p>
      <p>Blood Group: {student.bloodGroup}</p>
      <p>College: {student.college}</p>
      <p>Department: {student.department}</p>
    </div>
  );
}

export default ProfileList;



