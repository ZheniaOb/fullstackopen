const Header = (props) => {
  return <h2>{props.course.name}</h2>;
};

const Part = (props) => {
  return (
    <p>
      {props.part.name} {props.part.exercises}
    </p>
  );
};

const Content = (props) => {
  return (
    <div>
      {props.parts.map(part => <Part key={part.id} part={part} />)}       
     
    </div>  
  );
};

const Total = (props) => {
  return (
    <strong>
      Number of exercises{" "}
      {props.parts.reduce((sum,part) => sum + part.exercises, 0)}
    </strong>
  );
};

const Course = (props) => {
  return (
    <div>
      <Header course={props.course} />
      <Content parts={props.course.parts} />
      <Total parts={props.course.parts} />
    </div>
  );
};


export default Course;