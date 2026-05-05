function Car(props) {
    return (
      <div>
        <h2>{props.children}</h2>
        <p>Couleur : {props.color}</p>
      </div>
    );
  }
  
  export default Car;