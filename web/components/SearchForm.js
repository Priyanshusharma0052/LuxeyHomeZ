// A plain GET form: the properties page reads the values from the address.
export default function SearchForm({ values = {}, action = '/properties/' }) {
  return (
    <form className="search" action={action}>
      <div><label htmlFor="q">Locality or keyword</label><input id="q" name="q" defaultValue={values.q} placeholder="Try Rajpur Road or 3 BHK" /></div>
      <div><label htmlFor="type">Property type</label><select id="type" name="type" defaultValue={values.type}><option value="">All types</option><option>Residential</option><option>Flat</option><option>Villa</option><option>Plot</option><option>Commercial</option><option value="Farm">Agricultural</option></select></div>
      <div><label htmlFor="deal">Buy or rent</label><select id="deal" name="deal" defaultValue={values.deal}><option value="">Both</option><option value="sale">Buy</option><option value="rent">Rent</option></select></div>
      <div><label htmlFor="sort">Sort by</label><select id="sort" name="sort" defaultValue={values.sort}><option value="">Featured</option><option value="up">Price: low to high</option><option value="down">Price: high to low</option></select></div>
      <button className="btn">Search</button>
    </form>
  );
}
