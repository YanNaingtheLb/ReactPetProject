export default function Die(props){



    return(
        <>
        <button style={ {backgroundColor: props.held ? "green" : ""}} onClick={props.handleDiceHold}> {props.value} </button></>
    );
}