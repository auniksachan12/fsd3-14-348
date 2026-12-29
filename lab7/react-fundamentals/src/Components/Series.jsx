export default function Series(args){
  return(
    <>
    <h1>{args.name}</h1>
    <img src={args.imageUrl} alt={args.name} style={{height:"100px", width:"75px"}}></img>
    <h2>Platform- {args.platform}</h2>
    <h3>Genre - {args.Genre}</h3>
    <h4>Ratings: {args.rating}</h4>
    </>
  );
}