import Series from "./Series";
import {series} from '../data.js'

function SeriesList() {
  return (
    <>
        <h1>Book list are : total {series.length} found</h1>
        {
          books.map((item)=><Series {...item} />)
        }
    </>
  );
}

export default SeriesList;