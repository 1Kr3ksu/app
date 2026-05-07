
const Tel = ({ tel }) => {
  return <a href={tel}>{tel}</a>;
};export const PersonInfo = (props) => {
    return (
    <>
    <h2>{props.name}</h2>
    <h3>
        Tel: <Tel tel={props.tel} />
    </h3>
    <h3>Miasto: {props.city}</h3>
    </>
    )
};